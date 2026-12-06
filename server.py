"""Lightweight SQLite + Static File Backend for CMC Graduation Invitation 2026."""

from __future__ import annotations

import json
import os
import sqlite3
from datetime import datetime, timezone, timedelta
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from typing import Any
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "graduation.db")
PORT = int(os.environ.get("PORT", "8080"))
ADMIN_PIN = os.environ.get("ADMIN_PIN", "1312")

VN_TZ = timezone(timedelta(hours=7))

BLOCKED_STATIC_NAMES = {
    "server.py",
    "graduation.db",
    "graduation.db-journal",
    "graduation.db-wal",
    ".gitignore",
    "netlify.toml",
}

STARTER_WISHES = [
    (
        "Minh Anh · K22 CNTT",
        "",
        "join",
        "Chắc chắn sẽ tới",
        "Đi một mình",
        "Chúc mừng Tân Cử nhân! Hẹn 12:15 có mặt ở cổng Đại lộ Thăng Long làm vài kiểu ảnh kỷ niệm trước khi vào hội trường nhé.",
        "default",
        None,
        None,
        "",
        None,
        1,
        "2026-11-29T14:20:00+07:00",
    ),
    (
        "Gia Huy & Nhóm bạn thân",
        "",
        "photo",
        "Ghé chụp ảnh đầu giờ (12:00 – 13:30)",
        "Đi nhóm bạn",
        "Chúc bạn bước sang chặng đường mới thật rực rỡ, vững vàng và gặt hái thật nhiều thành công. Tụi mình sẽ mang hoa tới sớm!",
        "default",
        None,
        None,
        "",
        None,
        1,
        "2026-11-29T19:45:00+07:00",
    ),
]


def now_vn_iso() -> str:
    return datetime.now(VN_TZ).isoformat(timespec="seconds")


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, timeout=10.0)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_conn() as conn:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS rsvps (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                guest_name TEXT NOT NULL,
                contact TEXT DEFAULT '',
                attendance TEXT NOT NULL,
                attendance_label TEXT NOT NULL,
                guest_count TEXT DEFAULT '',
                wish TEXT DEFAULT '',
                page_id TEXT DEFAULT 'default',
                lat REAL,
                lng REAL,
                area_name TEXT DEFAULT '',
                distance_km REAL,
                is_sample INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS checkins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                lat REAL NOT NULL,
                lng REAL NOT NULL,
                area_name TEXT DEFAULT '',
                matched_page_id TEXT DEFAULT 'default',
                matched_guest_name TEXT DEFAULT '',
                user_agent TEXT DEFAULT '',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS guest_ranges (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                page_id TEXT NOT NULL,
                guest_name TEXT DEFAULT '',
                mode TEXT NOT NULL,
                lat REAL,
                lng REAL,
                radius_meters REAL,
                min_lat REAL,
                max_lat REAL,
                min_lng REAL,
                max_lng REAL,
                hero_note TEXT DEFAULT '',
                letter_title TEXT DEFAULT '',
                letter_body TEXT DEFAULT '',
                photo_url TEXT DEFAULT '',
                enabled INTEGER NOT NULL DEFAULT 1,
                created_at TEXT NOT NULL
            )
            """
        )
        count = conn.execute("SELECT COUNT(*) FROM rsvps").fetchone()[0]
        if count == 0:
            conn.executemany(
                """
                INSERT INTO rsvps (
                    guest_name, contact, attendance, attendance_label, guest_count,
                    wish, page_id, lat, lng, area_name, distance_km, is_sample, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                STARTER_WISHES,
            )
        conn.commit()


def serialize_rsvp_public(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "name": row["guest_name"],
        "attendance": row["attendance"],
        "attendanceLabel": row["attendance_label"],
        "guests": row["guest_count"] or "Đi một mình",
        "wish": row["wish"] or "",
        "createdAt": row["created_at"],
        "isSample": bool(row["is_sample"]),
    }


def serialize_rsvp_admin(row: sqlite3.Row) -> dict[str, Any]:
    data = serialize_rsvp_public(row)
    data.update(
        {
            "contact": row["contact"] or "",
            "pageId": row["page_id"] or "default",
            "lat": row["lat"],
            "lng": row["lng"],
            "areaName": row["area_name"] or "",
            "distanceKm": row["distance_km"],
        }
    )
    return data


def serialize_range(row: sqlite3.Row) -> dict[str, Any]:
    paragraphs = [
        p.strip() for p in (row["letter_body"] or "").splitlines() if p.strip()
    ]
    item: dict[str, Any] = {
        "id": row["id"],
        "enabled": bool(row["enabled"]),
        "pageId": row["page_id"] or "default",
        "guestName": row["guest_name"] or "",
        "mode": row["mode"],
        "heroNote": row["hero_note"] or "",
        "letterTitle": row["letter_title"] or "",
        "letterParagraphs": paragraphs,
        "photoUrl": row["photo_url"] or "",
        "createdAt": row["created_at"],
    }
    if row["mode"] == "radius":
        item["lat"] = row["lat"]
        item["lng"] = row["lng"]
        item["radiusMeters"] = row["radius_meters"]
    else:
        item["minLat"] = row["min_lat"]
        item["maxLat"] = row["max_lat"]
        item["minLng"] = row["min_lng"]
        item["maxLng"] = row["max_lng"]
    return item


def serialize_checkin(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "lat": row["lat"],
        "lng": row["lng"],
        "areaName": row["area_name"] or "",
        "matchedPageId": row["matched_page_id"] or "default",
        "matchedGuestName": row["matched_guest_name"] or "",
        "userAgent": row["user_agent"] or "",
        "createdAt": row["created_at"],
    }


def load_saved_graduate(conn: sqlite3.Connection) -> dict[str, Any] | None:
    row = conn.execute(
        "SELECT value FROM settings WHERE key = ?", ("graduate_profile",)
    ).fetchone()
    if not row:
        return None
    try:
        parsed = json.loads(row["value"])
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        return None


def to_float(val: Any) -> float | None:
    if val is None or val == "":
        return None
    try:
        return float(val)
    except (TypeError, ValueError):
        return None


class GraduationHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, format: str, *args: Any) -> None:
        # Keep logs concise and readable
        super().log_message(format, *args)

    def send_cors_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Pin")

    def send_json(self, status: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_cors_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def read_json_body(self) -> dict[str, Any] | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > 1_000_000:
            return None
        raw = self.rfile.read(length)
        try:
            parsed = json.loads(raw.decode("utf-8"))
            return parsed if isinstance(parsed, dict) else None
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def check_admin_pin(self) -> bool:
        pin = self.headers.get("X-Admin-Pin", "")
        if pin != ADMIN_PIN:
            self.send_json(401, {"ok": False, "error": "Sai mã PIN quản trị"})
            return False
        return True

    def is_blocked_static_path(self, raw_path: str) -> bool:
        parsed_path = urlparse(raw_path).path.lstrip("/")
        if not parsed_path:
            return False
        first_seg = parsed_path.split("/")[0]
        if first_seg.startswith("."):
            return True
        return parsed_path.lower() in BLOCKED_STATIC_NAMES

    def do_HEAD(self) -> None:
        if self.is_blocked_static_path(self.path):
            self.send_error(403, "Forbidden")
            return
        super().do_HEAD()

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/bootstrap":
            self.handle_bootstrap()
            return
        if path == "/api/admin/dashboard":
            if self.check_admin_pin():
                self.handle_admin_dashboard()
            return
        if path.startswith("/api/"):
            self.send_json(404, {"ok": False, "error": "Not found"})
            return
        if self.is_blocked_static_path(self.path):
            self.send_error(403, "Forbidden")
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/rsvps":
            self.handle_create_rsvp()
            return
        if path == "/api/checkins":
            self.handle_create_checkin()
            return
        if path == "/api/admin/ranges":
            if self.check_admin_pin():
                self.handle_create_range()
            return
        self.send_json(404, {"ok": False, "error": "Not found"})

    def do_PUT(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/admin/profile":
            if self.check_admin_pin():
                self.handle_save_profile()
            return
        self.send_json(404, {"ok": False, "error": "Not found"})

    def do_PATCH(self) -> None:
        path = urlparse(self.path).path
        if path.startswith("/api/checkins/"):
            item_id = path.split("/")[-1]
            if item_id.isdigit():
                self.handle_patch_checkin(int(item_id))
                return
        if path.startswith("/api/admin/ranges/"):
            item_id = path.split("/")[-1]
            if item_id.isdigit() and self.check_admin_pin():
                self.handle_toggle_range(int(item_id))
                return
        self.send_json(404, {"ok": False, "error": "Not found"})

    def do_DELETE(self) -> None:
        path = urlparse(self.path).path
        if path.startswith("/api/admin/rsvps/"):
            item_id = path.split("/")[-1]
            if item_id.isdigit() and self.check_admin_pin():
                self.handle_delete_row("rsvps", int(item_id))
                return
        if path.startswith("/api/admin/ranges/"):
            item_id = path.split("/")[-1]
            if item_id.isdigit() and self.check_admin_pin():
                self.handle_delete_row("guest_ranges", int(item_id))
                return
        if path == "/api/admin/checkins":
            if self.check_admin_pin():
                with get_conn() as conn:
                    conn.execute("DELETE FROM checkins")
                    conn.commit()
                self.send_json(200, {"ok": True})
                return
        if path.startswith("/api/admin/checkins/"):
            item_id = path.split("/")[-1]
            if item_id.isdigit() and self.check_admin_pin():
                self.handle_delete_row("checkins", int(item_id))
                return
        self.send_json(404, {"ok": False, "error": "Not found"})

    # --- Handlers ---
    def handle_bootstrap(self) -> None:
        with get_conn() as conn:
            graduate = load_saved_graduate(conn)
            range_rows = conn.execute(
                "SELECT * FROM guest_ranges ORDER BY id DESC"
            ).fetchall()
            wish_rows = conn.execute(
                "SELECT * FROM rsvps ORDER BY is_sample ASC, id DESC LIMIT 50"
            ).fetchall()
        self.send_json(
            200,
            {
                "ok": True,
                "graduate": graduate,
                "guestRanges": [serialize_range(r) for r in range_rows],
                "wishes": [serialize_rsvp_public(r) for r in wish_rows],
            },
        )

    def handle_create_rsvp(self) -> None:
        data = self.read_json_body()
        if not data:
            self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ"})
            return

        name = str(data.get("name", "")).strip()
        if not name:
            self.send_json(400, {"ok": False, "error": "Vui lòng nhập tên của bạn"})
            return

        contact = str(data.get("contact", "")).strip()
        attendance = str(data.get("attendance", "join")).strip() or "join"
        attendance_label = str(data.get("attendanceLabel", "")).strip() or attendance
        guest_count = str(data.get("guests", "Đi một mình")).strip()
        wish = str(data.get("wish", "")).strip()
        page_id = str(data.get("pageId", "default")).strip() or "default"
        lat = to_float(data.get("lat"))
        lng = to_float(data.get("lng"))
        area_name = str(data.get("areaName", "")).strip()
        distance_km = to_float(data.get("distanceKm"))
        created_at = now_vn_iso()

        with get_conn() as conn:
            cur = conn.execute(
                """
                INSERT INTO rsvps (
                    guest_name, contact, attendance, attendance_label, guest_count,
                    wish, page_id, lat, lng, area_name, distance_km, is_sample, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
                """,
                (
                    name,
                    contact,
                    attendance,
                    attendance_label,
                    guest_count,
                    wish,
                    page_id,
                    lat,
                    lng,
                    area_name,
                    distance_km,
                    created_at,
                ),
            )
            new_id = cur.lastrowid
            new_row = conn.execute("SELECT * FROM rsvps WHERE id = ?", (new_id,)).fetchone()
            wish_rows = conn.execute(
                "SELECT * FROM rsvps ORDER BY is_sample ASC, id DESC LIMIT 50"
            ).fetchall()
            conn.commit()

        self.send_json(
            201,
            {
                "ok": True,
                "item": serialize_rsvp_public(new_row),
                "wishes": [serialize_rsvp_public(r) for r in wish_rows],
            },
        )

    def handle_create_checkin(self) -> None:
        data = self.read_json_body()
        if not data:
            self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ"})
            return
        lat = to_float(data.get("lat"))
        lng = to_float(data.get("lng"))
        if lat is None or lng is None:
            self.send_json(400, {"ok": False, "error": "Thiếu tọa độ lat/lng"})
            return

        area_name = str(data.get("areaName", "")).strip()
        matched_page_id = str(data.get("matchedPageId", "default")).strip() or "default"
        matched_guest_name = str(data.get("matchedGuestName", "")).strip()
        user_agent = str(self.headers.get("User-Agent", ""))[:220]
        created_at = now_vn_iso()

        with get_conn() as conn:
            cur = conn.execute(
                """
                INSERT INTO checkins (
                    lat, lng, area_name, matched_page_id, matched_guest_name, user_agent, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    lat,
                    lng,
                    area_name,
                    matched_page_id,
                    matched_guest_name,
                    user_agent,
                    created_at,
                ),
            )
            conn.commit()
            new_id = cur.lastrowid

        self.send_json(201, {"ok": True, "id": new_id})

    def handle_patch_checkin(self, checkin_id: int) -> None:
        data = self.read_json_body()
        if not data:
            self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ"})
            return
        area_name = str(data.get("areaName", "")).strip()
        with get_conn() as conn:
            conn.execute(
                "UPDATE checkins SET area_name = ? WHERE id = ?",
                (area_name, checkin_id),
            )
            conn.commit()
        self.send_json(200, {"ok": True})

    def handle_admin_dashboard(self) -> None:
        with get_conn() as conn:
            rsvp_rows = conn.execute(
                "SELECT * FROM rsvps ORDER BY is_sample ASC, id DESC"
            ).fetchall()
            checkin_rows = conn.execute(
                "SELECT * FROM checkins ORDER BY id DESC LIMIT 100"
            ).fetchall()
            range_rows = conn.execute(
                "SELECT * FROM guest_ranges ORDER BY id DESC"
            ).fetchall()
            graduate = load_saved_graduate(conn)

            real_rsvps = [r for r in rsvp_rows if not r["is_sample"]]
            total_checkins = conn.execute("SELECT COUNT(*) FROM checkins").fetchone()[0]
            active_ranges = sum(1 for r in range_rows if r["enabled"])

            stats = {
                "totalRsvps": len(real_rsvps),
                "joinCount": sum(1 for r in real_rsvps if r["attendance"] == "join"),
                "photoCount": sum(1 for r in real_rsvps if r["attendance"] == "photo"),
                "remoteCount": sum(1 for r in real_rsvps if r["attendance"] == "remote"),
                "totalCheckins": total_checkins,
                "activeRanges": active_ranges,
            }

        self.send_json(
            200,
            {
                "ok": True,
                "stats": stats,
                "rsvps": [serialize_rsvp_admin(r) for r in rsvp_rows],
                "checkins": [serialize_checkin(c) for c in checkin_rows],
                "ranges": [serialize_range(r) for r in range_rows],
                "graduate": graduate,
            },
        )

    def handle_save_profile(self) -> None:
        data = self.read_json_body()
        if not data:
            self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ"})
            return
        with get_conn() as conn:
            conn.execute(
                """
                INSERT INTO settings (key, value) VALUES (?, ?)
                ON CONFLICT(key) DO UPDATE SET value = excluded.value
                """,
                ("graduate_profile", json.dumps(data, ensure_ascii=False)),
            )
            conn.commit()
        self.send_json(200, {"ok": True})

    def handle_create_range(self) -> None:
        data = self.read_json_body()
        if not data:
            self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ"})
            return

        mode = "box" if data.get("mode") == "box" else "radius"
        page_id = str(data.get("pageId", "cap3")).strip() or "cap3"
        guest_name = str(data.get("guestName", "")).strip()
        hero_note = str(data.get("heroNote", "")).strip()
        letter_title = str(data.get("letterTitle", "")).strip()
        letter_body = str(data.get("letterBody", "")).strip()
        photo_url = str(data.get("photoUrl", "")).strip()
        enabled = 0 if data.get("enabled") is False else 1

        lat = to_float(data.get("lat"))
        lng = to_float(data.get("lng"))
        radius_meters = to_float(data.get("radiusMeters"))
        min_lat = to_float(data.get("minLat"))
        max_lat = to_float(data.get("maxLat"))
        min_lng = to_float(data.get("minLng"))
        max_lng = to_float(data.get("maxLng"))

        if mode == "radius" and (lat is None or lng is None or radius_meters is None):
            self.send_json(400, {"ok": False, "error": "Thiếu lat, lng hoặc bán kính"})
            return
        if mode == "box" and (min_lat is None or max_lat is None or min_lng is None or max_lng is None):
            self.send_json(400, {"ok": False, "error": "Thiếu tọa độ min/max"})
            return

        with get_conn() as conn:
            cur = conn.execute(
                """
                INSERT INTO guest_ranges (
                    page_id, guest_name, mode, lat, lng, radius_meters,
                    min_lat, max_lat, min_lng, max_lng,
                    hero_note, letter_title, letter_body, photo_url, enabled, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    page_id,
                    guest_name,
                    mode,
                    lat,
                    lng,
                    radius_meters,
                    min_lat,
                    max_lat,
                    min_lng,
                    max_lng,
                    hero_note,
                    letter_title,
                    letter_body,
                    photo_url,
                    enabled,
                    now_vn_iso(),
                ),
            )
            conn.commit()
            new_id = cur.lastrowid

        self.send_json(201, {"ok": True, "id": new_id})

    def handle_toggle_range(self, range_id: int) -> None:
        data = self.read_json_body()
        if not data or "enabled" not in data:
            self.send_json(400, {"ok": False, "error": "Thiếu trạng thái enabled"})
            return
        enabled_val = 1 if data["enabled"] else 0
        with get_conn() as conn:
            conn.execute(
                "UPDATE guest_ranges SET enabled = ? WHERE id = ?",
                (enabled_val, range_id),
            )
            conn.commit()
        self.send_json(200, {"ok": True})

    def handle_delete_row(self, table: str, row_id: int) -> None:
        if table not in {"rsvps", "guest_ranges", "checkins"}:
            self.send_json(400, {"ok": False, "error": "Invalid table"})
            return
        with get_conn() as conn:
            conn.execute(f"DELETE FROM {table} WHERE id = ?", (row_id,))
            conn.commit()
        self.send_json(200, {"ok": True})


def main() -> None:
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), GraduationHandler)
    print(f"Graduation SQLite server running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

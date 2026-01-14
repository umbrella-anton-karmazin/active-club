# ERD

ERD в формате Mermaid (обновлять вместе с моделью данных).

```mermaid
erDiagram
  users {
    uuid id
    string telegram_id
    string username
    string first_name
    string last_name
    string phone
    string profile_name
    string profile_bio
    string access_status
    boolean is_admin
    datetime created_at
    datetime updated_at
  }

  clubs {
    uuid id
    string name
    string description
    string type
    string rules_text
    string invite_link
    boolean invite_visible_for_supporters
    int monthly_goal_value
    datetime created_at
    datetime updated_at
  }

  club_memberships {
    uuid id
    uuid user_id
    uuid club_id
    string role
    string status
    datetime created_at
    datetime updated_at
  }

  reports {
    uuid id
    uuid club_id
    uuid user_id
    date report_date
    float metric_value
    string text_content
    boolean is_hidden
    datetime created_at
    datetime updated_at
  }

  report_media {
    uuid id
    uuid report_id
    string s3_key
    string mime_type
    int size_bytes
    datetime created_at
  }

  report_complaints {
    uuid id
    uuid report_id
    uuid reporter_id
    string reason
    string status
    datetime created_at
    datetime updated_at
  }

  notification_logs {
    uuid id
    string event_type
    string channel
    string recipient_type
    uuid recipient_id
    string status
    json payload
    datetime created_at
    datetime updated_at
  }

  audit_logs {
    uuid id
    uuid actor_id
    string action_type
    string target_type
    uuid target_id
    json metadata
    datetime created_at
  }

  users ||--o{ club_memberships : has
  clubs ||--o{ club_memberships : has
  users ||--o{ reports : creates
  clubs ||--o{ reports : contains
  reports ||--o{ report_media : has
  reports ||--o{ report_complaints : has
  users ||--o{ report_complaints : files
```

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { migrateSQLRowIDs } from '@payloadcms/db-postgres/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE \"__payload_rows_1\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"link_type\" \"enum_pages_hero_links_link_type\" DEFAULT 'reference',\n\t\"link_new_tab\" boolean,\n\t\"link_url\" varchar,\n\t\"link_label\" varchar,\n\t\"link_appearance\" \"enum_pages_hero_links_link_appearance\" DEFAULT 'default',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_3\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"rich_text\" jsonb,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_5\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"link_type\" \"enum_pages_blocks_cta_links_link_type\" DEFAULT 'reference',\n\t\"link_new_tab\" boolean,\n\t\"link_url\" varchar,\n\t\"link_label\" varchar,\n\t\"link_appearance\" \"enum_pages_blocks_cta_links_link_appearance\" DEFAULT 'default',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_7\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_9\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"size\" \"enum_pages_blocks_content_columns_size\" DEFAULT 'oneThird',\n\t\"rich_text\" jsonb,\n\t\"enable_link\" boolean,\n\t\"link_type\" \"enum_pages_blocks_content_columns_link_type\" DEFAULT 'reference',\n\t\"link_new_tab\" boolean,\n\t\"link_url\" varchar,\n\t\"link_label\" varchar,\n\t\"link_appearance\" \"enum_pages_blocks_content_columns_link_appearance\" DEFAULT 'default',\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_11\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"media_id\" integer,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_13\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"intro_content\" jsonb,\n\t\"populate_by\" \"enum_pages_blocks_archive_populate_by\" DEFAULT 'collection',\n\t\"relation_to\" \"enum_pages_blocks_archive_relation_to\" DEFAULT 'posts',\n\t\"limit\" numeric DEFAULT 10,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_15\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"form_id\" integer,\n\t\"enable_intro\" boolean,\n\t\"intro_content\" jsonb,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_17\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_19\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"created_at\" timestamp(3) with time zone,\n\t\"expires_at\" timestamp(3) with time zone NOT NULL,\n\t\"refresh_count\" numeric,\n\t\"refreshed_at\" timestamp(3) with time zone,\n\t\"label\" varchar,\n\t\"type\" varchar,\n\t\"metadata\" jsonb,\n\t\"_uuid\" varchar NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_21\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"required\" boolean,\n\t\"default_value\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_23\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_25\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_27\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"message\" jsonb,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_29\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"default_value\" numeric,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_31\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"default_value\" varchar,\n\t\"placeholder\" varchar,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_33\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"label\" varchar NOT NULL,\n\t\"value\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_35\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_37\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"default_value\" varchar,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_39\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"_path\" text NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"label\" varchar,\n\t\"width\" numeric,\n\t\"default_value\" varchar,\n\t\"required\" boolean,\n\t\"block_name\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_41\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"email_to\" varchar,\n\t\"cc\" varchar,\n\t\"bcc\" varchar,\n\t\"reply_to\" varchar,\n\t\"email_from\" varchar,\n\t\"subject\" varchar DEFAULT 'You''ve received a new message.' NOT NULL,\n\t\"message\" jsonb,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_43\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"field\" varchar NOT NULL,\n\t\"value\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_45\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"relation_to\" varchar,\n\t\"category_i_d\" varchar,\n\t\"title\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_47\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"executed_at\" timestamp(3) with time zone NOT NULL,\n\t\"completed_at\" timestamp(3) with time zone NOT NULL,\n\t\"task_slug\" \"enum_payload_jobs_log_task_slug\" NOT NULL,\n\t\"task_i_d\" varchar NOT NULL,\n\t\"input\" jsonb NOT NULL,\n\t\"output\" jsonb,\n\t\"state\" \"enum_payload_jobs_log_state\" NOT NULL,\n\t\"error\" jsonb,\n\t\"parent_task_slug\" \"enum_payload_jobs_log_parent_task_slug\",\n\t\"parent_task_i_d\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_49\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"link_type\" \"enum_header_nav_items_link_type\" DEFAULT 'reference',\n\t\"link_new_tab\" boolean,\n\t\"link_url\" varchar,\n\t\"link_label\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_51\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"link_type\" \"enum_footer_nav_items_link_type\" DEFAULT 'reference',\n\t\"link_new_tab\" boolean,\n\t\"link_url\" varchar,\n\t\"link_label\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"pages_hero_links_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"pages_blocks_cta_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_5\" ADD CONSTRAINT \"pages_blocks_cta_links_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_3\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_7\" ADD CONSTRAINT \"pages_blocks_content_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_9\" ADD CONSTRAINT \"pages_blocks_content_columns_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_7\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_11\" ADD CONSTRAINT \"pages_blocks_media_block_media_id_media_id_fk\" FOREIGN KEY (\"media_id\") REFERENCES \"public\".\"media\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_11\" ADD CONSTRAINT \"pages_blocks_media_block_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_13\" ADD CONSTRAINT \"pages_blocks_archive_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_15\" ADD CONSTRAINT \"pages_blocks_form_block_form_id_forms_id_fk\" FOREIGN KEY (\"form_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_15\" ADD CONSTRAINT \"pages_blocks_form_block_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"pages\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_17\" ADD CONSTRAINT \"posts_populated_authors_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"posts\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_19\" ADD CONSTRAINT \"users_sessions_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"users\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_21\" ADD CONSTRAINT \"forms_blocks_checkbox_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_23\" ADD CONSTRAINT \"forms_blocks_country_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_25\" ADD CONSTRAINT \"forms_blocks_email_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_27\" ADD CONSTRAINT \"forms_blocks_message_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_29\" ADD CONSTRAINT \"forms_blocks_number_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_31\" ADD CONSTRAINT \"forms_blocks_select_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_33\" ADD CONSTRAINT \"forms_blocks_select_options_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_31\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_35\" ADD CONSTRAINT \"forms_blocks_state_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_37\" ADD CONSTRAINT \"forms_blocks_text_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_39\" ADD CONSTRAINT \"forms_blocks_textarea_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_41\" ADD CONSTRAINT \"forms_emails_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"forms\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_43\" ADD CONSTRAINT \"form_submissions_submission_data_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"form_submissions\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_45\" ADD CONSTRAINT \"search_categories_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"search\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_47\" ADD CONSTRAINT \"payload_jobs_log_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"payload_jobs\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_49\" ADD CONSTRAINT \"header_nav_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"header\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_51\" ADD CONSTRAINT \"footer_nav_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"footer\"(\"id\") ON DELETE cascade ON UPDATE no action;"
    ],
    "dialect": "postgresql",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX \"pages_hero_links_order_idx\" ON \"pages_hero_links\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_hero_links_parent_id_idx\" ON \"pages_hero_links\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_hero_links_parent_uuid_idx\" ON \"pages_hero_links\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_blocks_cta_links_order_idx\" ON \"pages_blocks_cta_links\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_cta_links_parent_id_idx\" ON \"pages_blocks_cta_links\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_cta_links_parent_uuid_idx\" ON \"pages_blocks_cta_links\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_blocks_cta_order_idx\" ON \"pages_blocks_cta\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_cta_parent_id_idx\" ON \"pages_blocks_cta\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_cta_path_idx\" ON \"pages_blocks_cta\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_content_columns_order_idx\" ON \"pages_blocks_content_columns\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_content_columns_parent_id_idx\" ON \"pages_blocks_content_columns\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"pages_blocks_content_columns_parent_uuid_idx\" ON \"pages_blocks_content_columns\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"pages_blocks_content_order_idx\" ON \"pages_blocks_content\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_content_parent_id_idx\" ON \"pages_blocks_content\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_content_path_idx\" ON \"pages_blocks_content\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_media_block_order_idx\" ON \"pages_blocks_media_block\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_media_block_parent_id_idx\" ON \"pages_blocks_media_block\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_media_block_path_idx\" ON \"pages_blocks_media_block\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_media_block_media_idx\" ON \"pages_blocks_media_block\" USING btree (\"media_id\");",
      "CREATE INDEX \"pages_blocks_archive_order_idx\" ON \"pages_blocks_archive\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_archive_parent_id_idx\" ON \"pages_blocks_archive\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_archive_path_idx\" ON \"pages_blocks_archive\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_form_block_order_idx\" ON \"pages_blocks_form_block\" USING btree (\"_order\");",
      "CREATE INDEX \"pages_blocks_form_block_parent_id_idx\" ON \"pages_blocks_form_block\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"pages_blocks_form_block_path_idx\" ON \"pages_blocks_form_block\" USING btree (\"_path\");",
      "CREATE INDEX \"pages_blocks_form_block_form_idx\" ON \"pages_blocks_form_block\" USING btree (\"form_id\");",
      "CREATE INDEX \"posts_populated_authors_order_idx\" ON \"posts_populated_authors\" USING btree (\"_order\");",
      "CREATE INDEX \"posts_populated_authors_parent_id_idx\" ON \"posts_populated_authors\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"posts_populated_authors_parent_uuid_idx\" ON \"posts_populated_authors\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"users_sessions_order_idx\" ON \"users_sessions\" USING btree (\"_order\");",
      "CREATE INDEX \"users_sessions_parent_id_idx\" ON \"users_sessions\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"users_sessions_parent_uuid_idx\" ON \"users_sessions\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"forms_blocks_checkbox_order_idx\" ON \"forms_blocks_checkbox\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_checkbox_parent_id_idx\" ON \"forms_blocks_checkbox\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_checkbox_path_idx\" ON \"forms_blocks_checkbox\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_country_order_idx\" ON \"forms_blocks_country\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_country_parent_id_idx\" ON \"forms_blocks_country\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_country_path_idx\" ON \"forms_blocks_country\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_email_order_idx\" ON \"forms_blocks_email\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_email_parent_id_idx\" ON \"forms_blocks_email\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_email_path_idx\" ON \"forms_blocks_email\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_message_order_idx\" ON \"forms_blocks_message\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_message_parent_id_idx\" ON \"forms_blocks_message\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_message_path_idx\" ON \"forms_blocks_message\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_number_order_idx\" ON \"forms_blocks_number\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_number_parent_id_idx\" ON \"forms_blocks_number\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_number_path_idx\" ON \"forms_blocks_number\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_select_options_order_idx\" ON \"forms_blocks_select_options\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_select_options_parent_id_idx\" ON \"forms_blocks_select_options\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"forms_blocks_select_options_parent_uuid_idx\" ON \"forms_blocks_select_options\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"forms_blocks_select_order_idx\" ON \"forms_blocks_select\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_select_parent_id_idx\" ON \"forms_blocks_select\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_select_path_idx\" ON \"forms_blocks_select\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_state_order_idx\" ON \"forms_blocks_state\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_state_parent_id_idx\" ON \"forms_blocks_state\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_state_path_idx\" ON \"forms_blocks_state\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_text_order_idx\" ON \"forms_blocks_text\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_text_parent_id_idx\" ON \"forms_blocks_text\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_text_path_idx\" ON \"forms_blocks_text\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_blocks_textarea_order_idx\" ON \"forms_blocks_textarea\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_blocks_textarea_parent_id_idx\" ON \"forms_blocks_textarea\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"forms_blocks_textarea_path_idx\" ON \"forms_blocks_textarea\" USING btree (\"_path\");",
      "CREATE INDEX \"forms_emails_order_idx\" ON \"forms_emails\" USING btree (\"_order\");",
      "CREATE INDEX \"forms_emails_parent_id_idx\" ON \"forms_emails\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"forms_emails_parent_uuid_idx\" ON \"forms_emails\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"form_submissions_submission_data_order_idx\" ON \"form_submissions_submission_data\" USING btree (\"_order\");",
      "CREATE INDEX \"form_submissions_submission_data_parent_id_idx\" ON \"form_submissions_submission_data\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"form_submissions_submission_data_parent_uuid_idx\" ON \"form_submissions_submission_data\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"search_categories_order_idx\" ON \"search_categories\" USING btree (\"_order\");",
      "CREATE INDEX \"search_categories_parent_id_idx\" ON \"search_categories\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"search_categories_parent_uuid_idx\" ON \"search_categories\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"payload_jobs_log_order_idx\" ON \"payload_jobs_log\" USING btree (\"_order\");",
      "CREATE INDEX \"payload_jobs_log_parent_id_idx\" ON \"payload_jobs_log\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"payload_jobs_log_parent_uuid_idx\" ON \"payload_jobs_log\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"header_nav_items_order_idx\" ON \"header_nav_items\" USING btree (\"_order\");",
      "CREATE INDEX \"header_nav_items_parent_id_idx\" ON \"header_nav_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"header_nav_items_parent_uuid_idx\" ON \"header_nav_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"footer_nav_items_order_idx\" ON \"footer_nav_items\" USING btree (\"_order\");",
      "CREATE INDEX \"footer_nav_items_parent_id_idx\" ON \"footer_nav_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"footer_nav_items_parent_uuid_idx\" ON \"footer_nav_items\" USING btree (\"_parent_id\",\"_uuid\");"
    ],
    "tables": [
      {
        "name": "pages_hero_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "link_type",
          "link_new_tab",
          "link_url",
          "link_label",
          "link_appearance",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_hero_links",
        "knownIndexes": [
          "pages_hero_links_order_idx",
          "pages_hero_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_0",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "pages_blocks_cta",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "rich_text",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_cta",
        "knownIndexes": [
          "pages_blocks_cta_order_idx",
          "pages_blocks_cta_parent_id_idx",
          "pages_blocks_cta_path_idx"
        ],
        "mapping": "__payload_row_map_2",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "pages_blocks_cta_links",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "link_type",
          "link_new_tab",
          "link_url",
          "link_label",
          "link_appearance",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_cta"
          }
        ],
        "key": "public.pages_blocks_cta_links",
        "knownIndexes": [
          "pages_blocks_cta_links_order_idx",
          "pages_blocks_cta_links_parent_id_idx"
        ],
        "mapping": "__payload_row_map_4",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_5"
      },
      {
        "name": "pages_blocks_content",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_content",
        "knownIndexes": [
          "pages_blocks_content_order_idx",
          "pages_blocks_content_parent_id_idx",
          "pages_blocks_content_path_idx"
        ],
        "mapping": "__payload_row_map_6",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_7"
      },
      {
        "name": "pages_blocks_content_columns",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "size",
          "rich_text",
          "enable_link",
          "link_type",
          "link_new_tab",
          "link_url",
          "link_label",
          "link_appearance",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.pages_blocks_content"
          }
        ],
        "key": "public.pages_blocks_content_columns",
        "knownIndexes": [
          "pages_blocks_content_columns_order_idx",
          "pages_blocks_content_columns_parent_id_idx"
        ],
        "mapping": "__payload_row_map_8",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_9"
      },
      {
        "name": "pages_blocks_media_block",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "media_id",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_media_block",
        "knownIndexes": [
          "pages_blocks_media_block_order_idx",
          "pages_blocks_media_block_parent_id_idx",
          "pages_blocks_media_block_path_idx",
          "pages_blocks_media_block_media_idx"
        ],
        "mapping": "__payload_row_map_10",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_11"
      },
      {
        "name": "pages_blocks_archive",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "intro_content",
          "populate_by",
          "relation_to",
          "limit",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_archive",
        "knownIndexes": [
          "pages_blocks_archive_order_idx",
          "pages_blocks_archive_parent_id_idx",
          "pages_blocks_archive_path_idx"
        ],
        "mapping": "__payload_row_map_12",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_13"
      },
      {
        "name": "pages_blocks_form_block",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "form_id",
          "enable_intro",
          "intro_content",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.pages_blocks_form_block",
        "knownIndexes": [
          "pages_blocks_form_block_order_idx",
          "pages_blocks_form_block_parent_id_idx",
          "pages_blocks_form_block_path_idx",
          "pages_blocks_form_block_form_idx"
        ],
        "mapping": "__payload_row_map_14",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_15"
      },
      {
        "name": "posts_populated_authors",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.posts_populated_authors",
        "knownIndexes": [
          "posts_populated_authors_order_idx",
          "posts_populated_authors_parent_id_idx"
        ],
        "mapping": "__payload_row_map_16",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_17"
      },
      {
        "name": "users_sessions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "created_at",
          "expires_at",
          "refresh_count",
          "refreshed_at",
          "label",
          "type",
          "metadata",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.users_sessions",
        "knownIndexes": [
          "users_sessions_order_idx",
          "users_sessions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_18",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_19"
      },
      {
        "name": "forms_blocks_checkbox",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "default_value",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_checkbox",
        "knownIndexes": [
          "forms_blocks_checkbox_order_idx",
          "forms_blocks_checkbox_parent_id_idx",
          "forms_blocks_checkbox_path_idx"
        ],
        "mapping": "__payload_row_map_20",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_21"
      },
      {
        "name": "forms_blocks_country",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_country",
        "knownIndexes": [
          "forms_blocks_country_order_idx",
          "forms_blocks_country_parent_id_idx",
          "forms_blocks_country_path_idx"
        ],
        "mapping": "__payload_row_map_22",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_23"
      },
      {
        "name": "forms_blocks_email",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_email",
        "knownIndexes": [
          "forms_blocks_email_order_idx",
          "forms_blocks_email_parent_id_idx",
          "forms_blocks_email_path_idx"
        ],
        "mapping": "__payload_row_map_24",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_25"
      },
      {
        "name": "forms_blocks_message",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "message",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_message",
        "knownIndexes": [
          "forms_blocks_message_order_idx",
          "forms_blocks_message_parent_id_idx",
          "forms_blocks_message_path_idx"
        ],
        "mapping": "__payload_row_map_26",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_27"
      },
      {
        "name": "forms_blocks_number",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_number",
        "knownIndexes": [
          "forms_blocks_number_order_idx",
          "forms_blocks_number_parent_id_idx",
          "forms_blocks_number_path_idx"
        ],
        "mapping": "__payload_row_map_28",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_29"
      },
      {
        "name": "forms_blocks_select",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "placeholder",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_select",
        "knownIndexes": [
          "forms_blocks_select_order_idx",
          "forms_blocks_select_parent_id_idx",
          "forms_blocks_select_path_idx"
        ],
        "mapping": "__payload_row_map_30",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_31"
      },
      {
        "name": "forms_blocks_select_options",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "value",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.forms_blocks_select"
          }
        ],
        "key": "public.forms_blocks_select_options",
        "knownIndexes": [
          "forms_blocks_select_options_order_idx",
          "forms_blocks_select_options_parent_id_idx"
        ],
        "mapping": "__payload_row_map_32",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_33"
      },
      {
        "name": "forms_blocks_state",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_state",
        "knownIndexes": [
          "forms_blocks_state_order_idx",
          "forms_blocks_state_parent_id_idx",
          "forms_blocks_state_path_idx"
        ],
        "mapping": "__payload_row_map_34",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_35"
      },
      {
        "name": "forms_blocks_text",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_text",
        "knownIndexes": [
          "forms_blocks_text_order_idx",
          "forms_blocks_text_parent_id_idx",
          "forms_blocks_text_path_idx"
        ],
        "mapping": "__payload_row_map_36",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_37"
      },
      {
        "name": "forms_blocks_textarea",
        "columns": [
          "_order",
          "_parent_id",
          "_path",
          "id",
          "name",
          "label",
          "width",
          "default_value",
          "required",
          "block_name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_blocks_textarea",
        "knownIndexes": [
          "forms_blocks_textarea_order_idx",
          "forms_blocks_textarea_parent_id_idx",
          "forms_blocks_textarea_path_idx"
        ],
        "mapping": "__payload_row_map_38",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_39"
      },
      {
        "name": "forms_emails",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "email_to",
          "cc",
          "bcc",
          "reply_to",
          "email_from",
          "subject",
          "message",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.forms_emails",
        "knownIndexes": [
          "forms_emails_order_idx",
          "forms_emails_parent_id_idx"
        ],
        "mapping": "__payload_row_map_40",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_41"
      },
      {
        "name": "form_submissions_submission_data",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "field",
          "value",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.form_submissions_submission_data",
        "knownIndexes": [
          "form_submissions_submission_data_order_idx",
          "form_submissions_submission_data_parent_id_idx"
        ],
        "mapping": "__payload_row_map_42",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_43"
      },
      {
        "name": "search_categories",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "relation_to",
          "category_i_d",
          "title",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.search_categories",
        "knownIndexes": [
          "search_categories_order_idx",
          "search_categories_parent_id_idx"
        ],
        "mapping": "__payload_row_map_44",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_45"
      },
      {
        "name": "payload_jobs_log",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "executed_at",
          "completed_at",
          "task_slug",
          "task_i_d",
          "input",
          "output",
          "state",
          "error",
          "parent_task_slug",
          "parent_task_i_d",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.payload_jobs_log",
        "knownIndexes": [
          "payload_jobs_log_order_idx",
          "payload_jobs_log_parent_id_idx"
        ],
        "mapping": "__payload_row_map_46",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_47"
      },
      {
        "name": "header_nav_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "link_type",
          "link_new_tab",
          "link_url",
          "link_label",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.header_nav_items",
        "knownIndexes": [
          "header_nav_items_order_idx",
          "header_nav_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_48",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_49"
      },
      {
        "name": "footer_nav_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "link_type",
          "link_new_tab",
          "link_url",
          "link_label",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.footer_nav_items",
        "knownIndexes": [
          "footer_nav_items_order_idx",
          "footer_nav_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_50",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_51"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}

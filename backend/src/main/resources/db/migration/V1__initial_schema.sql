CREATE TABLE teachers (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name VARCHAR(50) NOT NULL,
  middle_name VARCHAR(50) DEFAULT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY email (email)
);

CREATE TABLE classes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  teacher_id BIGINT UNSIGNED NOT NULL,
  class_code VARCHAR(13) NOT NULL,
  section VARCHAR(100) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_classes_class_code (class_code),
  KEY teacher_id (teacher_id),
  CONSTRAINT classes_ibfk_1
    FOREIGN KEY (teacher_id) REFERENCES teachers (id) ON DELETE CASCADE
);

CREATE TABLE assessments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  class_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  assessment_type ENUM('FORMATIVE', 'SUMMATIVE') NOT NULL DEFAULT 'FORMATIVE',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY class_id (class_id),
  CONSTRAINT assessments_ibfk_1
    FOREIGN KEY (class_id) REFERENCES classes (id) ON DELETE CASCADE
);

CREATE TABLE assessment_files (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  assessment_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_type ENUM('reference', 'questions', 'instructions', 'other') NOT NULL DEFAULT 'other',
  PRIMARY KEY (id),
  KEY assessment_id (assessment_id),
  CONSTRAINT assessment_files_ibfk_1
    FOREIGN KEY (assessment_id) REFERENCES assessments (id) ON DELETE CASCADE
);

CREATE TABLE students (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  class_id BIGINT UNSIGNED NOT NULL,
  first_name VARCHAR(50) NOT NULL,
  middle_name VARCHAR(50) DEFAULT NULL,
  last_name VARCHAR(50) NOT NULL,
  PRIMARY KEY (id),
  KEY class_id (class_id),
  CONSTRAINT students_ibfk_1
    FOREIGN KEY (class_id) REFERENCES classes (id) ON DELETE CASCADE
);

CREATE TABLE student_answers (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  assessment_id BIGINT UNSIGNED NOT NULL,
  student_id BIGINT UNSIGNED NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  teacher_feedback TEXT DEFAULT NULL,
  final_score DECIMAL(8, 2) DEFAULT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY one_answer_per_student (assessment_id, student_id),
  KEY student_id (student_id),
  CONSTRAINT student_answers_ibfk_1
    FOREIGN KEY (assessment_id) REFERENCES assessments (id) ON DELETE CASCADE,
  CONSTRAINT student_answers_ibfk_2
    FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE
);

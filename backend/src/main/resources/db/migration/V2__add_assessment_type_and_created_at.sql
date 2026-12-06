ALTER TABLE assessments
  ADD COLUMN assessment_type ENUM('FORMATIVE', 'SUMMATIVE') DEFAULT NULL AFTER description,
  ADD COLUMN created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP AFTER assessment_type;

UPDATE assessments
SET assessment_type = 'FORMATIVE'
WHERE assessment_type IS NULL;

ALTER TABLE assessments
  MODIFY COLUMN assessment_type ENUM('FORMATIVE', 'SUMMATIVE') NOT NULL DEFAULT 'FORMATIVE';

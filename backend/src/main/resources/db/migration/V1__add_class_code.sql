SET @class_code_exists := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'classes'
    AND COLUMN_NAME = 'class_code'
);

SET @add_class_code_sql := IF(
  @class_code_exists = 0,
  'ALTER TABLE classes ADD COLUMN class_code VARCHAR(13) NULL',
  'SELECT 1'
);
PREPARE add_class_code_statement FROM @add_class_code_sql;
EXECUTE add_class_code_statement;
DEALLOCATE PREPARE add_class_code_statement;

UPDATE classes
SET class_code = CONCAT(
  SUBSTRING(SHA2(CONCAT('Matahum-class-', id), 256), 1, 6),
  '-',
  SUBSTRING(SHA2(CONCAT('Matahum-class-', id), 256), 7, 6)
)
WHERE class_code IS NULL OR class_code = '';

ALTER TABLE classes
  MODIFY class_code VARCHAR(13) NOT NULL;

SET @class_code_constraint_exists := (
  SELECT COUNT(*)
  FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE()
    AND TABLE_NAME = 'classes'
    AND CONSTRAINT_NAME = 'uk_classes_class_code'
);

SET @add_class_code_constraint_sql := IF(
  @class_code_constraint_exists = 0,
  'ALTER TABLE classes ADD CONSTRAINT uk_classes_class_code UNIQUE (class_code)',
  'SELECT 1'
);
PREPARE add_class_code_constraint_statement FROM @add_class_code_constraint_sql;
EXECUTE add_class_code_constraint_statement;
DEALLOCATE PREPARE add_class_code_constraint_statement;

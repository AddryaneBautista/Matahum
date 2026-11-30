ALTER TABLE classes
  ADD COLUMN class_code VARCHAR(13) NULL;

UPDATE classes
SET class_code = CONCAT(
  SUBSTRING(SHA2(CONCAT('Matahum-class-', id), 256), 1, 6),
  '-',
  SUBSTRING(SHA2(CONCAT('Matahum-class-', id), 256), 7, 6)
);

ALTER TABLE classes
  MODIFY class_code VARCHAR(13) NOT NULL,
  ADD CONSTRAINT uk_classes_class_code UNIQUE (class_code);

package com.company.app.classrooms.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

import com.company.app.assessments.entity.Assessment;
import com.company.app.auth.entity.Teacher;

@Entity(name = "classes")
@Table(name = "classes")
public class TeacherClass {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id", nullable = false)
  private Long id;

  @Column(name = "class_code", nullable = false, unique = true, length = 13)
  private String classCode;

  @Column(name = "section", nullable = false, length = 100)
  private String section;

  @Column(name = "subject", nullable = false, length = 100)
  private String subject;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "teacher_id", nullable = false)
  private Teacher teacher;

  @OneToMany(mappedBy = "teacherClass")
  private List<Student> students = new ArrayList<>();

  @OneToMany(mappedBy = "teacherClass")
  private List<Assessment> assessments = new ArrayList<>();

  public Long getId() {
    return id;
  }

  public String getClassCode() {
    return classCode;
  }

  public void setClassCode(String classCode) {
    this.classCode = classCode;
  }

  public String getSection() {
    return section;
  }

  public void setSection(String v) {
    section = v;
  }

  public String getSubject() {
    return subject;
  }

  public void setSubject(String v) {
    subject = v;
  }

  public Teacher getTeacher() {
    return teacher;
  }

  public void setTeacher(Teacher v) {
    teacher = v;
  }

  public List<Student> getStudents() {
    return students;
  }

  public List<Assessment> getAssessments() {
    return assessments;
  }
}

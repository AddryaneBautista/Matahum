package com.company.app.assessments.entity;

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

import com.company.app.classrooms.entity.TeacherClass;

@Entity(name = "assessments")
@Table(name = "assessments")
public class Assessment {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id", nullable = false)
  private Long id;

  @Column(name = "title", nullable = false, length = 255)
  private String title;

  @Column(name = "description", columnDefinition = "text")
  private String description;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "class_id", nullable = false)
  private TeacherClass teacherClass;

  @OneToMany(mappedBy = "assessment")
  private List<AssessmentFile> files = new ArrayList<>();

  @OneToMany(mappedBy = "assessment")
  private List<StudentAnswer> answers = new ArrayList<>();

  public Long getId() {
    return id;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String v) {
    title = v;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String v) {
    description = v;
  }

  public TeacherClass getTeacherClass() {
    return teacherClass;
  }

  public void setTeacherClass(TeacherClass v) {
    teacherClass = v;
  }

  public List<AssessmentFile> getFiles() {
    return files;
  }

  public List<StudentAnswer> getAnswers() {
    return answers;
  }
}

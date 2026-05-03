package com.placement.model;

import java.time.LocalDateTime;

public class Application {
    private int id;
    private int studentId;
    private int placementId;
    private String resumePath;
    private String status;
    private LocalDateTime appliedAt;

    // Joined display fields
    private String studentName;
    private String studentEmail;
    private String studentCollege;
    private double studentPercentage;
    private int studentBacklogs;
    private String companyName;
    private String jobRole;
    private String eligibility;

    public Application() {}

    public int getId() { return id; } public void setId(int id) { this.id = id; }
    public int getStudentId() { return studentId; } public void setStudentId(int v) { this.studentId = v; }
    public int getPlacementId() { return placementId; } public void setPlacementId(int v) { this.placementId = v; }
    public String getResumePath() { return resumePath; } public void setResumePath(String v) { this.resumePath = v; }
    public String getStatus() { return status; } public void setStatus(String v) { this.status = v; }
    public LocalDateTime getAppliedAt() { return appliedAt; } public void setAppliedAt(LocalDateTime v) { this.appliedAt = v; }
    public String getStudentName() { return studentName; } public void setStudentName(String v) { this.studentName = v; }
    public String getStudentEmail() { return studentEmail; } public void setStudentEmail(String v) { this.studentEmail = v; }
    public String getStudentCollege() { return studentCollege; } public void setStudentCollege(String v) { this.studentCollege = v; }
    public double getStudentPercentage() { return studentPercentage; } public void setStudentPercentage(double v) { this.studentPercentage = v; }
    public int getStudentBacklogs() { return studentBacklogs; } public void setStudentBacklogs(int v) { this.studentBacklogs = v; }
    public String getCompanyName() { return companyName; } public void setCompanyName(String v) { this.companyName = v; }
    public String getJobRole() { return jobRole; } public void setJobRole(String v) { this.jobRole = v; }
    public String getEligibility() { return eligibility; } public void setEligibility(String v) { this.eligibility = v; }
}

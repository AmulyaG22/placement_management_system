package com.placement.model;

import java.time.LocalDate;

/**
 * Represents one campus placement record (company drive).
 * Matches the "placement" table columns (see schema.sql).
 */
public class Placement {
private String college;
    private int id;
    /** Company name */
    private String name;
    /** Drive / announcement date */
    private LocalDate date;
    /** Required qualification (e.g. B.Tech CSE) */
    private String qualification;
    /** Academic year (e.g. 2025) */
    private int year;
    private String jobRole;
    private String eligibility;
    public Placement() {
    }

  public Placement(int id, String college, String name, LocalDate date, String qualification, int year, String jobRole, String eligibility) {
    this.id = id;
    this.college = college;
    this.name = name;
    this.date = date;
    this.qualification = qualification;
    this.year = year;
    this.jobRole = jobRole;       // ✅ FIX
    this.eligibility = eligibility; // ✅ FIX
}

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }
    public String getCollege() {
    return college;
}

public void setCollege(String college) {
    this.college = college;
}
public String getJobRole() { return jobRole; }
public void setJobRole(String jobRole) { this.jobRole = jobRole; }

public String getEligibility() { return eligibility; }
public void setEligibility(String eligibility) { this.eligibility = eligibility; }
}

package com.placement.model;

public class Student {
    private int id;
    private String name;
    private String email;
    private String password;
    private String college;
    private double percentage;
    private int backlogs;

    public Student() {}

    public Student(int id, String name, String email, String password,
                   String college, double percentage, int backlogs) {
        this.id = id; this.name = name; this.email = email;
        this.password = password; this.college = college;
        this.percentage = percentage; this.backlogs = backlogs;
    }

    public int getId() { return id; } public void setId(int id) { this.id = id; }
    public String getName() { return name; } public void setName(String n) { this.name = n; }
    public String getEmail() { return email; } public void setEmail(String e) { this.email = e; }
    public String getPassword() { return password; } public void setPassword(String p) { this.password = p; }
    public String getCollege() { return college; } public void setCollege(String c) { this.college = c; }
    public double getPercentage() { return percentage; } public void setPercentage(double p) { this.percentage = p; }
    public int getBacklogs() { return backlogs; } public void setBacklogs(int b) { this.backlogs = b; }
}

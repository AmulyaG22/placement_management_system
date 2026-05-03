package com.placement.dao;

import com.placement.model.Application;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class ApplicationDao {

    private final DataSource dataSource;
    public ApplicationDao(DataSource dataSource) { this.dataSource = dataSource; }

    public Application insert(Application app) throws SQLException {
        String sql = "INSERT INTO application (student_id,placement_id,resume_path,status) VALUES (?,?,?,?)";
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, app.getStudentId()); ps.setInt(2, app.getPlacementId());
            ps.setString(3, app.getResumePath());
            ps.setString(4, app.getStatus() != null ? app.getStatus() : "PENDING");
            ps.executeUpdate();
            try (ResultSet k = ps.getGeneratedKeys()) { if (k.next()) app.setId(k.getInt(1)); }
        }
        return app;
    }

    public List<Application> findAllWithDetails() throws SQLException {
        String sql = """
            SELECT a.id, a.student_id, a.placement_id, a.resume_path, a.status, a.applied_at,
                   s.name AS student_name, s.email AS student_email, s.college AS student_college,
                   s.percentage AS student_percentage, s.backlogs AS student_backlogs,
                   p.name AS company_name, p.job_role, p.eligibility
            FROM application a
            JOIN student s ON a.student_id = s.id
            JOIN placement p ON a.placement_id = p.id
            ORDER BY a.applied_at DESC""";
        List<Application> list = new ArrayList<>();
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) list.add(map(rs));
        }
        return list;
    }

    public List<Application> findByStudentId(int studentId) throws SQLException {
        String sql = """
            SELECT a.id, a.student_id, a.placement_id, a.resume_path, a.status, a.applied_at,
                   s.name AS student_name, s.email AS student_email, s.college AS student_college,
                   s.percentage AS student_percentage, s.backlogs AS student_backlogs,
                   p.name AS company_name, p.job_role, p.eligibility
            FROM application a
            JOIN student s ON a.student_id = s.id
            JOIN placement p ON a.placement_id = p.id
            WHERE a.student_id = ?
            ORDER BY a.applied_at DESC""";
        List<Application> list = new ArrayList<>();
        try (Connection c = dataSource.getConnection(); PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, studentId);
            try (ResultSet rs = ps.executeQuery()) { while (rs.next()) list.add(map(rs)); }
        }
        return list;
    }

    public boolean alreadyApplied(int studentId, int placementId) throws SQLException {
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(
                     "SELECT 1 FROM application WHERE student_id=? AND placement_id=?")) {
            ps.setInt(1, studentId); ps.setInt(2, placementId);
            try (ResultSet rs = ps.executeQuery()) { return rs.next(); }
        }
    }

    private Application map(ResultSet rs) throws SQLException {
        Application a = new Application();
        a.setId(rs.getInt("id")); a.setStudentId(rs.getInt("student_id"));
        a.setPlacementId(rs.getInt("placement_id")); a.setResumePath(rs.getString("resume_path"));
        a.setStatus(rs.getString("status"));
        Timestamp ts = rs.getTimestamp("applied_at");
        if (ts != null) a.setAppliedAt(ts.toLocalDateTime());
        a.setStudentName(rs.getString("student_name")); a.setStudentEmail(rs.getString("student_email"));
        a.setStudentCollege(rs.getString("student_college"));
        a.setStudentPercentage(rs.getDouble("student_percentage"));
        a.setStudentBacklogs(rs.getInt("student_backlogs"));
        a.setCompanyName(rs.getString("company_name")); a.setJobRole(rs.getString("job_role"));
        a.setEligibility(rs.getString("eligibility"));
        return a;
    }
    public void updateStatus(int id, String status) throws SQLException {
    String sql = "UPDATE application SET status = ? WHERE id = ?";

    try (Connection c = dataSource.getConnection();
         PreparedStatement ps = c.prepareStatement(sql)) {

        ps.setString(1, status);   // ACCEPTED / REJECTED
        ps.setInt(2, id);

        ps.executeUpdate();
    }
}
}

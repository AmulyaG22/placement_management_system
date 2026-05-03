package com.placement.dao;

import com.placement.model.Placement;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * Data access for placements using plain JDBC (PreparedStatement only — no JPA).
 */
@Repository
public class PlacementDao {

    private final DataSource dataSource;

    public PlacementDao(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    /**
     * Inserts a new row and returns the entity including generated id.
     */
    public Placement insert(Placement placement) throws SQLException {
        // Column "placement_date" maps to Java field "date" (avoids SQL keyword confusion)
        // "year" quoted — reserved keyword in H2 (dev profile)
        String sql = """
               INSERT INTO placement (college, name, placement_date, qualification, "year", job_role, eligibility)
VALUES (?, ?, ?, ?, ?, ?, ?)
                """;

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, placement.getCollege());
            ps.setString(2, placement.getName());
            ps.setDate(3, Date.valueOf(placement.getDate()));
            ps.setString(4, placement.getQualification());
            ps.setInt(5, placement.getYear());
ps.setString(6, placement.getJobRole());
ps.setString(7, placement.getEligibility());
            ps.executeUpdate();

            try (ResultSet keys = ps.getGeneratedKeys()) {
                if (keys.next()) {
                    placement.setId(keys.getInt(1));
                }
            }
        }
        return placement;
    }

    /**
     * Loads every placement row, ordered by id.
     */
    public List<Placement> findAll() throws SQLException {
        String sql = "SELECT id, college, name, placement_date, qualification, \"year\", job_role, eligibility FROM placement ORDER BY id";
        List<Placement> list = new ArrayList<>();

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                int id = rs.getInt("id");
                String college = rs.getString("college");
                String name = rs.getString("name");
                LocalDate date = rs.getDate("placement_date").toLocalDate();
                String qualification = rs.getString("qualification");
                int year = rs.getInt("year");
                String jobRole = rs.getString("job_role");
                String eligibility = rs.getString("eligibility");
                list.add(new Placement(id, college, name, date, qualification, year, jobRole, eligibility));
            }
        }
        return list;
    }
    public void delete(int id) throws SQLException {
    String sql = "DELETE FROM placement WHERE id = ?";
    
    try (Connection conn = dataSource.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {

        ps.setInt(1, id);
        ps.executeUpdate();
    }
}
public void update(Placement p) throws SQLException {
    String sql = "UPDATE placement SET college=?, name=?, placement_date=?, qualification=?, \"year\"=?, job_role=?, eligibility=? WHERE id=?";

    try (Connection conn = dataSource.getConnection();
         PreparedStatement ps = conn.prepareStatement(sql)) {

        ps.setString(1, p.getCollege());
        ps.setString(2, p.getName());
        ps.setDate(3, Date.valueOf(p.getDate()));
        ps.setString(4, p.getQualification());
        ps.setInt(5, p.getYear());
        ps.setString(6, p.getJobRole());
        ps.setString(7, p.getEligibility());
        ps.setInt(8, p.getId());

        ps.executeUpdate();
    }
}

}

package com.placement.dao;

import com.placement.model.Student;
import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class StudentDao {

    private final DataSource dataSource;
    public StudentDao(DataSource dataSource) { this.dataSource = dataSource; }

    public Student insert(Student s) throws SQLException {
        String sql = "INSERT INTO student (name,email,password,college,percentage,backlogs) VALUES (?,?,?,?,?,?)";
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, s.getName()); ps.setString(2, s.getEmail());
            ps.setString(3, s.getPassword()); ps.setString(4, s.getCollege());
            ps.setDouble(5, s.getPercentage()); ps.setInt(6, s.getBacklogs());
            ps.executeUpdate();
            try (ResultSet k = ps.getGeneratedKeys()) { if (k.next()) s.setId(k.getInt(1)); }
        }
        return s;
    }

    public Student findByEmail(String email) throws SQLException {
        String sql = "SELECT id,name,email,password,college,percentage,backlogs FROM student WHERE email=?";
        try (Connection c = dataSource.getConnection(); PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setString(1, email);
            try (ResultSet rs = ps.executeQuery()) { if (rs.next()) return map(rs); }
        }
        return null;
    }

    public Student findById(int id) throws SQLException {
        String sql = "SELECT id,name,email,password,college,percentage,backlogs FROM student WHERE id=?";
        try (Connection c = dataSource.getConnection(); PreparedStatement ps = c.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) { if (rs.next()) return map(rs); }
        }
        return null;
    }

    public List<Student> findAll() throws SQLException {
        String sql = "SELECT id,name,email,password,college,percentage,backlogs FROM student ORDER BY id";
        List<Student> list = new ArrayList<>();
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) list.add(map(rs));
        }
        return list;
    }

    public boolean emailExists(String email) throws SQLException {
        try (Connection c = dataSource.getConnection();
             PreparedStatement ps = c.prepareStatement("SELECT 1 FROM student WHERE email=?")) {
            ps.setString(1, email);
            try (ResultSet rs = ps.executeQuery()) { return rs.next(); }
        }
    }

    private Student map(ResultSet rs) throws SQLException {
        return new Student(rs.getInt("id"), rs.getString("name"), rs.getString("email"),
                rs.getString("password"), rs.getString("college"),
                rs.getDouble("percentage"), rs.getInt("backlogs"));
    }
}

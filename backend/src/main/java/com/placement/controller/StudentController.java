package com.placement.controller;

import com.placement.dao.StudentDao;
import com.placement.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"})
public class StudentController {

    private static final String ADMIN_EMAIL    = "admin@placement.com";
    private static final String ADMIN_PASSWORD = "admin123";

    private final StudentDao studentDao;
    public StudentController(StudentDao studentDao) { this.studentDao = studentDao; }

    /** POST /api/students/login — { email, password, role } */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email"), password = body.get("password");
        String role  = body.getOrDefault("role", "student");
        try {
            if ("admin".equalsIgnoreCase(role)) {
                if (ADMIN_EMAIL.equals(email) && ADMIN_PASSWORD.equals(password))
                    return ResponseEntity.ok(Map.of("success", true, "role", "admin", "student", ""));
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("success", false, "message", "Invalid admin credentials"));
            }
            Student s = studentDao.findByEmail(email);
            if (s == null || !s.getPassword().equals(password))
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("success", false, "message", "Invalid email or password"));
            s.setPassword(null);
            return ResponseEntity.ok(Map.of("success", true, "role", "student", "student", s));
        } catch (SQLException e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    /** POST /api/students/register */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Student student) {
        try {
            if (studentDao.emailExists(student.getEmail()))
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("success", false, "message", "Email already registered"));
            Student saved = studentDao.insert(student);
            saved.setPassword(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("success", true, "student", saved));
        } catch (SQLException e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    /** GET /api/students — admin use */
    @GetMapping
    public ResponseEntity<?> getAll() {
        try {
            List<Student> list = studentDao.findAll();
            list.forEach(s -> s.setPassword(null));
            return ResponseEntity.ok(list);
        } catch (SQLException e) {
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }
}

package com.placement.controller;

import com.placement.dao.ApplicationDao;
import com.placement.model.Application;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.SQLException;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/apply")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"})
public class ApplicationController {

    private static final String UPLOAD_DIR = System.getProperty("user.home") + "/placement-uploads/";

    private final ApplicationDao applicationDao;

    public ApplicationController(ApplicationDao applicationDao) {
        this.applicationDao = applicationDao;
        new File(UPLOAD_DIR).mkdirs();
    }

    /** POST /api/apply  (multipart: studentId, placementId, resume) */
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> apply(
            @RequestParam("studentId")   int studentId,
            @RequestParam("placementId") int placementId,
            @RequestParam(value = "resume", required = false) MultipartFile resume) {
        try {
            if (applicationDao.alreadyApplied(studentId, placementId))
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("success", false, "message", "Already applied for this placement"));

            String resumePath = null;
            if (resume != null && !resume.isEmpty()) {
                String ext  = resume.getOriginalFilename() != null && resume.getOriginalFilename().contains(".")
                              ? resume.getOriginalFilename().substring(resume.getOriginalFilename().lastIndexOf('.'))
                              : ".pdf";
                String name = UUID.randomUUID() + "_" + studentId + "_" + placementId + ext;
                Files.copy(resume.getInputStream(), Paths.get(UPLOAD_DIR + name));
                resumePath = UPLOAD_DIR + name;
            }

            Application app = new Application();
            app.setStudentId(studentId); app.setPlacementId(placementId);
            app.setResumePath(resumePath); app.setStatus("PENDING");
            applicationDao.insert(app);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("success", true, "message", "Application submitted!", "applicationId", app.getId()));
        } catch (SQLException e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", "File upload error: " + e.getMessage()));
        }
    }

    /** GET /api/apply/all — admin */
    @GetMapping("/all")
    public ResponseEntity<?> getAll() {
        try { return ResponseEntity.ok(applicationDao.findAllWithDetails()); }
        catch (SQLException e) { return ResponseEntity.status(500).body(e.getMessage()); }
    }

    /** GET /api/apply/student/{id} */
    @GetMapping("/student/{id}")
    public ResponseEntity<?> getByStudent(@PathVariable int id) {
        try { return ResponseEntity.ok(applicationDao.findByStudentId(id)); }
        catch (SQLException e) { return ResponseEntity.status(500).body(e.getMessage()); }
    }
    @PutMapping("/status/{id}")
public ResponseEntity<?> updateStatus(@PathVariable int id, @RequestBody Map<String, String> req) {
    try {
        String status = req.get("status");
        applicationDao.updateStatus(id, status);

        return ResponseEntity.ok(Map.of("success", true));
    } catch (SQLException e) {
        return ResponseEntity.status(500).body(e.getMessage());
    }
    
}

}

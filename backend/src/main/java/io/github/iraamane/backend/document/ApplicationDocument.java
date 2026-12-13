package io.github.iraamane.backend.document;

import io.github.iraamane.backend.application.Application;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ApplicationDocument {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fileName;

    @Column(nullable = false, unique = true)
    private String fileUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;
}


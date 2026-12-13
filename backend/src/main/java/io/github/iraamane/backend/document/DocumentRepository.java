package io.github.iraamane.backend.document;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DocumentRepository extends  JpaRepository<ApplicationDocument, Long>  {
    List<ApplicationDocument> findAllByApplicationId(Long applicationId);

}

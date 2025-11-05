package com.inspirequote.repository;

import com.inspirequote.entity.Quote;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuoteRepository extends JpaRepository<Quote, Long> {
    // Paging used for DB-agnostic random selection
    Page<Quote> findAll(Pageable pageable);

    List<Quote> findByCategoryOrderByDateAddedDesc(String category);

    List<Quote> findByTextContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrderByDateAddedDesc(String text, String author);

    List<Quote> findByCategoryAndTextContainingIgnoreCaseOrCategoryAndAuthorContainingIgnoreCaseOrderByDateAddedDesc(String category1, String text, String category2, String author);

    @Query("SELECT DISTINCT q.category FROM Quote q ORDER BY q.category")
    List<String> findDistinctCategories();
}

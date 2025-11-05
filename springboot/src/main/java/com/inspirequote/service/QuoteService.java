package com.inspirequote.service;

import com.inspirequote.entity.Quote;
import com.inspirequote.repository.QuoteRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class QuoteService {
    private final QuoteRepository repository;
    private final Random random = new Random();

    private Quote cachedDailyQuote;
    private LocalDate cachedDate;

    public QuoteService(QuoteRepository repository) {
        this.repository = repository;
    }

    public Quote getDailyQuote() {
        LocalDate today = LocalDate.now();
        if (cachedDailyQuote != null && today.equals(cachedDate)) {
            return cachedDailyQuote;
        }
        Quote quote = getRandomQuote();
        cachedDailyQuote = quote;
        cachedDate = today;
        return quote;
    }

    public Quote getRandomQuote() {
        long count = repository.count();
        if (count == 0) {
            throw new IllegalStateException("No quotes found");
        }
        int index = random.nextInt((int) count);
        Page<Quote> page = repository.findAll(PageRequest.of(index, 1));
        return page.getContent().get(0);
    }

    public List<Quote> getAllQuotes(String category, String search) {
        if (category != null && !category.isBlank() && search != null && !search.isBlank()) {
            return repository.findByCategoryAndTextContainingIgnoreCaseOrCategoryAndAuthorContainingIgnoreCaseOrderByDateAddedDesc(category, search, category, search);
        }
        if (category != null && !category.isBlank()) {
            return repository.findByCategoryOrderByDateAddedDesc(category);
        }
        if (search != null && !search.isBlank()) {
            return repository.findByTextContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrderByDateAddedDesc(search, search);
        }
        return repository.findAll(Sort.by(Sort.Direction.DESC, "dateAdded"));
    }

    public Optional<Quote> getById(Long id) {
        return repository.findById(id);
    }

    public Quote create(Quote quote) {
        return repository.save(quote);
    }

    public Optional<Quote> update(Long id, Quote updated) {
        return repository.findById(id).map(existing -> {
            existing.setAuthor(updated.getAuthor());
            existing.setText(updated.getText());
            existing.setCategory(updated.getCategory());
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) return false;
        repository.deleteById(id);
        return true;
    }

    public List<String> getCategories() {
        return repository.findDistinctCategories();
    }
}

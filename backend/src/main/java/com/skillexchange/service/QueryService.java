package com.skillexchange.service;

import com.skillexchange.model.Query;
import com.skillexchange.repository.QueryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class QueryService {

    @Autowired
    private QueryRepository queryRepository;

    public Query createQuery(Query query) {
        query.setCreatedAt(LocalDateTime.now());
        query.setUpdatedAt(LocalDateTime.now());
        query.setStatus("OPEN");
        query.setViews(0);
        query.setUpvotes(0);
        return queryRepository.save(query);
    }

    public List<Query> getAllQueries(int page, int size, String status) {
        List<Query> queries = queryRepository.findAll();

        if (status != null && !status.isEmpty()) {
            queries = queries.stream()
                    .filter(q -> q.getStatus().equals(status))
                    .collect(Collectors.toList());
        }

        // Simple pagination
        int start = page * size;
        int end = Math.min((page + 1) * size, queries.size());

        if (start >= queries.size()) {
            return List.of();
        }

        return queries.subList(start, end);
    }

    public Query getQueryById(String id) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));

        // Increment views
        query.setViews(query.getViews() + 1);
        return queryRepository.save(query);
    }

    public Query updateQuery(String id, Query queryDetails) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));

        if (queryDetails.getTitle() != null) {
            query.setTitle(queryDetails.getTitle());
        }
        if (queryDetails.getDescription() != null) {
            query.setDescription(queryDetails.getDescription());
        }
        if (queryDetails.getStatus() != null) {
            query.setStatus(queryDetails.getStatus());
        }

        query.setUpdatedAt(LocalDateTime.now());
        return queryRepository.save(query);
    }

    public void deleteQuery(String id) {
        if (!queryRepository.existsById(id)) {
            throw new RuntimeException("Query not found");
        }
        queryRepository.deleteById(id);
    }

    public Query closeQuery(String id) {
        Query query = queryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Query not found"));

        query.setStatus("CLOSED");
        query.setClosedAt(LocalDateTime.now());
        query.setUpdatedAt(LocalDateTime.now());

        return queryRepository.save(query);
    }

    public List<Query> getQueriesByUser(String userId) {
        return queryRepository.findByUserId(userId);
    }

    public List<Query> getQueriesByStatus(String status) {
        return queryRepository.findByStatus(status);
    }
}
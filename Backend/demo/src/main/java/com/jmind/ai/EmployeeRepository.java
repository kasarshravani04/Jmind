package com.jmind.ai;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    // Spring Boot automatically writes the SQL query for this method!
    Optional<Employee> findByNameIgnoreCase(String name);
}
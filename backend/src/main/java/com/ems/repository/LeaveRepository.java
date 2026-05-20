package com.ems.repository;

import com.ems.entity.Leave;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {
    Page<Leave> findByEmployeeId(Long employeeId, Pageable pageable);
    Page<Leave> findByStatus(Leave.Status status, Pageable pageable);
    List<Leave> findByEmployeeIdAndStatus(Long employeeId, Leave.Status status);
}

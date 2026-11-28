package com.finguard.fraud.repository;

import com.finguard.fraud.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, String> {
    List<Transaction> findBySenderAccountNumber(String senderAccountNumber);
    List<Transaction> findByReceiverAccountNumber(String receiverAccountNumber);
    List<Transaction> findTop50ByOrderByCreatedAtDesc();
}

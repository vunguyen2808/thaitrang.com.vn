package com.team.project.database.service;

import com.team.project.database.entity.AccountEntity;
import com.team.project.database.repository.AccountEntityRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class AccountEntityService extends AbstractEntityService<AccountEntityRepository, AccountEntity, UUID> {

    public AccountEntityService(AccountEntityRepository repository) {
        super(repository);
    }

    public Optional<AccountEntity> findByUserLogin(String login) {
        return repository.findByUserLogin(login);
    }
}

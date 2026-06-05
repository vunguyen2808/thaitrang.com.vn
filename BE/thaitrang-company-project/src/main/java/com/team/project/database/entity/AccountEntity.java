package com.team.project.database.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.team.project.database.model.AccountRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "tbl_account")
public class AccountEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "user_login", length = 100, nullable = false, unique = true)
    private String userLogin;

    @Column(name = "user_email", length = 200, nullable = false, unique = true)
    private String userEmail;

    @Column(name = "full_name", length = 200, nullable = false)
    private String fullName;

    @Column(name = "password", length = 200, nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", length = 50, nullable = false)
    private AccountRole role;

    @JsonIgnore
    public List<GrantedAuthority> getGrantedAuthorities() {
        Set<GrantedAuthority> authorities = new HashSet<>();
        authorities.add(role.getSecurityRole().getGrantedAuthority());
        return authorities.stream().toList();
    }
}

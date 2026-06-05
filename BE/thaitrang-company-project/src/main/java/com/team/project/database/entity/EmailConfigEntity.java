package com.team.project.database.entity;

import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailProtocol;
import com.team.project.database.model.EmailSecure;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "tbl_email_config")
public class EmailConfigEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "email", nullable = false, length = 200)
    private String email;

    @Column(name = "password", nullable = false, length = 200)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(name = "protocol", nullable = false, length = 50)
    private EmailProtocol protocol;

    @Column(name = "host", nullable = false, length = 200)
    private String host;

    @Column(name = "port", nullable = false)
    private Integer port;

    @Enumerated(EnumType.STRING)
    @Column(name = "secure", nullable = false, length = 50)
    private EmailSecure secure;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private ActiveStatus status;
}
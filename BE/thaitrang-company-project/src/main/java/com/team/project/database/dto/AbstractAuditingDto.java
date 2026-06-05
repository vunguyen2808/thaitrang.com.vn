package com.team.project.database.dto;

import com.team.project.lib.convert.AbstractJsonSerializable;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
public abstract class AbstractAuditingDto extends AbstractJsonSerializable {
    protected Instant createdDate;
    protected Instant lastModifiedDate;
}

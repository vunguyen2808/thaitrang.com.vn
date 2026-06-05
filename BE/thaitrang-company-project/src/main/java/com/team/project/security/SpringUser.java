package com.team.project.security;

import com.team.project.database.entity.AccountEntity;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Getter
public class SpringUser implements UserDetails {
    private final AccountEntity accountEntity;
    private final String username;
    private final String password;
    private final List<GrantedAuthority> grantedAuthorities;

    public SpringUser(AccountEntity accountEntity) {
        this.accountEntity = accountEntity;
        this.username = accountEntity.getUserLogin();
        this.password = accountEntity.getPassword();
        this.grantedAuthorities = accountEntity.getGrantedAuthorities();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return grantedAuthorities;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return isEnabled();
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return isEnabled();
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}

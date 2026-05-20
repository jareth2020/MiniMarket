package com.minimarket.config;

import com.minimarket.entity.Role;
import com.minimarket.entity.User;
import com.minimarket.repository.RoleRepository;
import com.minimarket.repository.UserRepository;
import java.time.Instant;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {
  private final RoleRepository roleRepository;
  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  @Bean
  CommandLineRunner seedData() {
    return args -> {
      Role adminRole = roleRepository.findByName("ADMIN").orElseGet(() -> {
        Role role = new Role();
        role.setName("ADMIN");
        return roleRepository.save(role);
      });

      Role employeeRole = roleRepository.findByName("EMPLOYEE").orElseGet(() -> {
        Role role = new Role();
        role.setName("EMPLOYEE");
        return roleRepository.save(role);
      });

      Role clientRole = roleRepository.findByName("CLIENT").orElseGet(() -> {
        Role role = new Role();
        role.setName("CLIENT");
        return roleRepository.save(role);
      });

      User admin = userRepository.findByUsername("admin").orElseGet(User::new);
      admin.setUsername("admin");
      admin.setPasswordHash(passwordEncoder.encode("admin123"));
      admin.setFullName("Admin Demo");
      admin.setEmail("admin@minimarket.local");
      admin.setActive(true);
      if (admin.getCreatedAt() == null) {
        admin.setCreatedAt(Instant.now());
      }
      admin.setRoles(Set.of(adminRole, employeeRole, clientRole));
      userRepository.save(admin);

      User employee = userRepository.findByUsername("employee").orElseGet(User::new);
      employee.setUsername("employee");
      employee.setPasswordHash(passwordEncoder.encode("employee123"));
      employee.setFullName("Empleado Demo");
      employee.setEmail("employee@minimarket.local");
      employee.setActive(true);
      if (employee.getCreatedAt() == null) {
        employee.setCreatedAt(Instant.now());
      }
      employee.setRoles(Set.of(employeeRole));
      userRepository.save(employee);
    };
  }
}

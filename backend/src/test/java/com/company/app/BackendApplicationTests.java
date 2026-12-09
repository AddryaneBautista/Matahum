package com.company.app;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "cookie.secure=true")
@AutoConfigureMockMvc
class BackendApplicationTests {

  @Autowired private MockMvc mockMvc;

  @Test
  void contextLoads() {}

  @Test
  void cookieBasedMutationReachesAuthorization() throws Exception {
    mockMvc
        .perform(
            patch("/api/student-answers/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"finalScore\":75}"))
        .andExpect(status().isUnauthorized());
  }
}

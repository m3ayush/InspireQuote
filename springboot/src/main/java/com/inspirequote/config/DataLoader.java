package com.inspirequote.config;

import com.inspirequote.entity.Quote;
import com.inspirequote.repository.QuoteRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile("local")
public class DataLoader {

    @Bean
    CommandLineRunner seedQuotes(QuoteRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                Quote q1 = new Quote();
                q1.setAuthor("Albert Einstein");
                q1.setText("Life is like riding a bicycle. To keep your balance, you must keep moving.");
                q1.setCategory("Wisdom");

                Quote q2 = new Quote();
                q2.setAuthor("Walt Disney");
                q2.setText("The way to get started is to quit talking and begin doing.");
                q2.setCategory("Motivation");

                Quote q3 = new Quote();
                q3.setAuthor("Confucius");
                q3.setText("It does not matter how slowly you go as long as you do not stop.");
                q3.setCategory("Perseverance");

                repo.save(q1);
                repo.save(q2);
                repo.save(q3);
            }
        };
    }
}

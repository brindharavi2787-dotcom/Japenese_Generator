# Japanese Quiz Generator - Extended Implementation Guide

**Companion Document to Main Specification**  
**Version:** 1.0  
**Date:** December 15, 2024

---

## Table of Contents

1. [Testing Strategy](#testing-strategy)
2. [Security & Best Practices](#security-best-practices)
3. [Deployment Guide](#deployment-guide)
4. [Monitoring & Analytics](#monitoring-analytics)
5. [Troubleshooting](#troubleshooting)
6. [Future Enhancements](#future-enhancements)
7. [Appendices](#appendices)

---

## Testing Strategy

### Unit Testing

**Component Tests (Vitest + React Testing Library):**

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  it('applies correct variant styles', () => {
    const { rerender } = render(<Button variant="primary">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-primary');
    
    rerender(<Button variant="secondary">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-secondary');
  });
});
```

**Business Logic Tests:**

```typescript
import { describe, it, expect } from 'vitest';
import { buildQuizPrompt } from './promptBuilder';
import { validateQuestion } from './questionValidator';

describe('Quiz Prompt Builder', () => {
  it('generates correct prompt for N4 level', () => {
    const params = {
      jlptLevel: 'N4',
      topic: 'restaurant',
      focusAreas: ['vocabulary', 'particles'],
      questionTypes: { multiple_choice: 10, fill_blank: 5 },
      difficulty: 6.5,
      includeFurigana: true
    };
    
    const prompt = buildQuizPrompt(params);
    
    expect(prompt).toContain('JLPT Level: N4');
    expect(prompt).toContain('restaurant');
    expect(prompt).toContain('Multiple Choice: 10 questions');
    expect(prompt).toContain('Fill in the Blank: 5 questions');
  });

  it('includes custom instructions when provided', () => {
    const params = {
      // ... other params
      customInstructions: 'Focus on polite form'
    };
    
    const prompt = buildQuizPrompt(params);
    expect(prompt).toContain('Focus on polite form');
  });
});

describe('Question Validator', () => {
  it('throws error when required fields missing', () => {
    const invalidQuestion = {
      id: 1,
      type: 'multiple_choice'
      // missing other required fields
    };
    
    expect(() => validateQuestion(invalidQuestion, 0)).toThrow();
  });

  it('validates multiple choice has 4 options', () => {
    const question = {
      id: 1,
      type: 'multiple_choice',
      question_jp: 'Test',
      question_en: 'Test',
      correct_answer: 'A',
      explanation: 'Test',
      options: [{id: 'A', text: 'Option 1', is_correct: true}] // Only 1 option
    };
    
    expect(() => validateQuestion(question, 0)).toThrow('must have exactly 4 options');
  });

  it('ensures exactly one correct answer', () => {
    const question = {
      id: 1,
      type: 'multiple_choice',
      question_jp: 'Test',
      question_en: 'Test',
      correct_answer: 'A',
      explanation: 'Test',
      options: [
        {id: 'A', text: 'Opt 1', is_correct: true},
        {id: 'B', text: 'Opt 2', is_correct: true}, // Two correct!
        {id: 'C', text: 'Opt 3', is_correct: false},
        {id: 'D', text: 'Opt 4', is_correct: false}
      ]
    };
    
    expect(() => validateQuestion(question, 0)).toThrow('exactly 1 correct answer');
  });
});
```

---

### Integration Testing

**Quiz Creation Flow:**

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { QuizWizard } from './QuizWizard';

describe('Quiz Creation Flow', () => {
  const user = userEvent.setup();

  it('completes full quiz creation', async () => {
    render(<QuizWizard />);

    // Step 1: Configuration
    await user.type(screen.getByLabelText(/Japanese Title/i), 'レストラン');
    await user.type(screen.getByLabelText(/English Title/i), 'Restaurant');
    await user.click(screen.getByText('N4'));
    await user.click(screen.getByLabelText(/Vocabulary/i));
    await user.click(screen.getByText('Next'));

    // Step 2: AI Settings
    expect(screen.getByText(/AI Generation Settings/i)).toBeInTheDocument();
    
    const mcSlider = screen.getByLabelText(/Multiple Choice/i);
    await user.clear(mcSlider);
    await user.type(mcSlider, '10');
    
    await user.click(screen.getByText(/Generate Questions/i));

    // Wait for generation
    await waitFor(() => {
      expect(screen.getByText(/Generating/i)).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText(/Question 1 of 10/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    // Step 3: Review
    expect(screen.getByText(/Review & Edit/i)).toBeInTheDocument();
    expect(screen.getAllByTestId('question-card')).toHaveLength(10);

    // Publish
    await user.click(screen.getByText(/Publish/i));
    
    await waitFor(() => {
      expect(screen.getByText(/Successfully Published/i)).toBeInTheDocument();
    });
  });
});
```

---

### E2E Testing (Playwright)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Quiz Generator', () => {
  test('complete workflow from creation to publishing', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to quiz creation
    await page.click('text=Create New Quiz');
    
    // Step 1: Fill configuration
    await page.fill('[name="titleJp"]', 'レストラン会話');
    await page.fill('[name="titleEn"]', 'Restaurant Conversation');
    await page.click('[data-level="N4"]');
    await page.check('[name="vocabulary"]');
    await page.check('[name="particles"]');
    await page.selectOption('[name="topic"]', 'restaurant_dining');
    
    // Set number of questions to 15
    await page.fill('[name="numQuestions"]', '15');
    
    await page.click('text=Next: AI Settings');
    
    // Step 2: Configure AI
    await page.fill('[name="multiple_choice"]', '10');
    await page.fill('[name="fill_blank"]', '5');
    await page.check('[name="includeFurigana"]');
    await page.check('[name="commonMistakes"]');
    
    await page.click('text=Generate Questions');
    
    // Wait for generation to complete
    await page.waitForSelector('text=✓ Validating Japanese grammar', {
      timeout: 30000
    });
    
    // Step 3: Verify questions generated
    await expect(page.locator('.question-card')).toHaveCount(15);
    
    // Edit first question
    await page.click('.question-card:first-child >> text=Edit');
    await page.fill('[name="points"]', '15');
    await page.fill('[name="explanation"]', 'Updated explanation');
    await page.click('text=Save Changes');
    
    // Proceed to publish
    await page.click('text=Next: Publish');
    
    // Configure assignment
    await page.click('text=All N4 Students');
    await page.fill('[name="dueDate"]', '2024-01-25');
    await page.fill('[name="dueTime"]', '23:59');
    await page.fill('[name="timeLimit"]', '30');
    await page.selectOption('[name="attempts"]', '2');
    
    await page.check('[name="shuffleQuestions"]');
    await page.check('[name="sendEmail"]');
    
    // Publish
    await page.click('text=Publish to Narao');
    
    // Verify success
    await expect(page.locator('text=Successfully Published')).toBeVisible();
    await expect(page.locator('text=28 students notified')).toBeVisible();
    
    const assignmentId = await page.locator('[data-testid="assignment-id"]').textContent();
    expect(assignmentId).toMatch(/narao_assign_\d+/);
  });

  test('handles AI generation errors gracefully', async ({ page }) => {
    // Intercept API call and return error
    await page.route('**/api/generate/questions', route => {
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'AI service unavailable' })
      });
    });
    
    await page.goto('/quiz/new');
    
    // Fill minimal form
    await page.fill('[name="titleJp"]', 'テスト');
    await page.fill('[name="titleEn"]', 'Test');
    await page.click('[data-level="N5"]');
    await page.check('[name="vocabulary"]');
    await page.click('text=Next');
    
    await page.fill('[name="multiple_choice"]', '5');
    await page.click('text=Generate Questions');
    
    // Verify error handling
    await expect(page.locator('.toast-error')).toBeVisible();
    await expect(page.locator('text=Failed to generate questions')).toBeVisible();
    
    // Verify retry option available
    await expect(page.locator('text=Try Again')).toBeVisible();
  });

  test('validates required fields', async ({ page }) => {
    await page.goto('/quiz/new');
    
    // Try to proceed without filling required fields
    await page.click('text=Next');
    
    // Verify validation errors
    await expect(page.locator('text=Japanese title is required')).toBeVisible();
    await expect(page.locator('text=English title is required')).toBeVisible();
    await expect(page.locator('text=Please select JLPT level')).toBeVisible();
  });

  test('supports Japanese IME input', async ({ page }) => {
    await page.goto('/quiz/new');
    
    const input = page.locator('[name="titleJp"]');
    
    // Type Japanese characters
    await input.type('レストラン');
    await expect(input).toHaveValue('レストラン');
    
    // Type with kanji
    await input.clear();
    await input.type('日本語');
    await expect(input).toHaveValue('日本語');
  });
});

test.describe('Question Editor', () => {
  test('edits question successfully', async ({ page }) => {
    // Assume quiz already generated
    await page.goto('/quiz/123/edit');
    
    // Click edit on first question
    await page.click('.question-card:first-child >> text=Edit');
    
    // Modify question
    await page.fill('[name="questionJp"]', '新しい質問文');
    await page.fill('[name="questionEn"]', 'New question text');
    
    // Change correct answer
    await page.click('[data-option="C"]');
    
    // Update explanation
    await page.fill('[name="explanation"]', 'Updated detailed explanation');
    
    // Save
    await page.click('text=Save Changes');
    
    // Verify changes reflected
    await expect(page.locator('.question-card:first-child')).toContainText('新しい質問文');
  });

  test('regenerates question with AI', async ({ page }) => {
    await page.goto('/quiz/123/edit');
    
    const initialText = await page.locator('.question-card:first-child').textContent();
    
    // Click regenerate
    await page.click('.question-card:first-child >> text=Regenerate');
    
    // Wait for regeneration
    await page.waitForSelector('text=Regenerating...', { state: 'hidden' });
    
    // Verify question changed
    const newText = await page.locator('.question-card:first-child').textContent();
    expect(newText).not.toBe(initialText);
  });
});
```

---

### Performance Testing

**Load Testing with k6:**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 10 }, // Ramp up to 10 users
    { duration: '5m', target: 10 }, // Stay at 10 users
    { duration: '2m', target: 50 }, // Ramp up to 50 users
    { duration: '5m', target: 50 }, // Stay at 50 users
    { duration: '2m', target: 0 },  // Ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<5000'], // 95% of requests under 5s
    http_req_failed: ['rate<0.01'],    // Error rate below 1%
  },
};

export default function () {
  // Test quiz generation endpoint
  const payload = JSON.stringify({
    model: 'claude-sonnet-4-5',
    jlpt_level: 'N4',
    topic: 'restaurant',
    focus_areas: ['vocabulary'],
    num_questions: 10,
    question_types: { multiple_choice: 10 },
    difficulty: 6,
    include_furigana: true
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer test-token'
    },
  };

  const res = http.post('http://localhost:3000/api/generate/questions', payload, params);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time OK': (r) => r.timings.duration < 5000,
    'has questions': (r) => JSON.parse(r.body).questions.length === 10,
  });

  sleep(1);
}
```

**Frontend Performance Metrics:**

```typescript
// Performance monitoring
export function measurePerformance() {
  if ('performance' in window) {
    const navigation = performance.getEntriesByType('navigation')[0];
    
    const metrics = {
      // Core Web Vitals
      FCP: getFCP(),
      LCP: getLCP(),
      FID: getFID(),
      CLS: getCLS(),
      
      // Additional metrics
      TTFB: navigation.responseStart - navigation.requestStart,
      loadTime: navigation.loadEventEnd - navigation.fetchStart,
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.fetchStart,
    };
    
    // Send to analytics
    sendToAnalytics('performance', metrics);
    
    return metrics;
  }
}

// Largest Contentful Paint
function getLCP() {
  return new Promise((resolve) => {
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      resolve(lastEntry.renderTime || lastEntry.loadTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });
  });
}

// First Input Delay
function getFID() {
  return new Promise((resolve) => {
    new PerformanceObserver((list) => {
      const firstInput = list.getEntries()[0];
      resolve(firstInput.processingStart - firstInput.startTime);
    }).observe({ entryTypes: ['first-input'] });
  });
}

// Cumulative Layout Shift
function getCLS() {
  let clsValue = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
      }
    }
  }).observe({ entryTypes: ['layout-shift'] });
  return clsValue;
}
```

---

## Security & Best Practices

### Input Validation & Sanitization

```typescript
import DOMPurify from 'dompurify';
import { z } from 'zod';

// Zod schemas for validation
export const quizConfigSchema = z.object({
  title_jp: z.string()
    .min(1, 'Japanese title required')
    .max(255, 'Title too long')
    .regex(/^[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf\u3400-\u4dbf]+$/,
           'Invalid Japanese characters'),
  
  title_en: z.string()
    .min(1, 'English title required')
    .max(255, 'Title too long'),
  
  jlpt_level: z.enum(['N5', 'N4', 'N3', 'N2', 'N1']),
  
  topic: z.string().min(1).max(100),
  
  focus_areas: z.array(z.string()).min(1, 'Select at least one focus area'),
  
  num_questions: z.number()
    .int()
    .min(5, 'Minimum 5 questions')
    .max(50, 'Maximum 50 questions'),
  
  difficulty: z.number()
    .min(1)
    .max(10)
});

// Sanitization helper
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'u'],
    ALLOWED_ATTR: []
  });
}

// XSS prevention
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// SQL injection prevention (Prisma handles this, but for raw queries)
export function sanitizeSql(input: string): string {
  // Remove or escape dangerous characters
  return input.replace(/['";\\]/g, '');
}
```

---

### Authentication & Authorization (Future)

```typescript
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

// JWT token generation
export function generateToken(userId: string): string {
  return jwt.sign(
    { userId, role: 'tutor' },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  );
}

// JWT verification middleware
export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
}

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Role-based access control
export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
}
```

---

### Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

// General API rate limiter
export const apiLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rl:api:',
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Stricter limit for AI generation
export const aiGenerationLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rl:ai:',
  }),
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // 20 quiz generations per hour
  message: 'AI generation limit reached. Please try again in an hour.',
});

// Apply to routes
app.use('/api/', apiLimiter);
app.use('/api/generate/', aiGenerationLimiter);
```

---

### CORS Configuration

```typescript
import cors from 'cors';

const corsOptions: cors.CorsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:3000',
      'https://quiz-generator.example.com',
      'https://narao.platform'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400 // 24 hours
};

app.use(cors(corsOptions));
```

---

### Content Security Policy

```typescript
import helmet from 'helmet';

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", 'https://api.anthropic.com', 'https://api.narao.platform'],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  })
);
```

---

## Deployment Guide

### Docker Setup

**Frontend Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Build
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --quiet --tries=1 --spider http://localhost/health || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Health check endpoint
    location /health {
        access_log off;
        return 200 "OK";
        add_header Content-Type text/plain;
    }
}
```

---

**Backend Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build TypeScript
RUN npm run build

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node healthcheck.js || exit 1

EXPOSE 3000

# Run migrations and start
CMD npx prisma migrate deploy && node dist/server.js
```

---

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://backend:3000
    depends_on:
      - backend
    restart: unless-stopped
    networks:
      - app-network

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:${DB_PASSWORD}@db:5432/quiz_gen
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
      - NARAO_API_URL=${NARAO_API_URL}
      - NARAO_API_KEY=${NARAO_API_KEY}
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    restart: unless-stopped
    networks:
      - app-network

  db:
    image: postgres:15-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=${DB_PASSWORD}
      - POSTGRES_DB=quiz_gen
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user -d quiz_gen"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped
    networks:
      - app-network

volumes:
  postgres_data:
  redis_data:

networks:
  app-network:
    driver: bridge
```

---

### CI/CD Pipeline (GitHub Actions)

**.github/workflows/deploy.yml:**
```yaml
name: Build and Deploy

on:
  push:
    branches: [main, staging]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '18'
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run type check
        run: npm run type-check
      
      - name: Run tests
        run: npm test -- --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Log in to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v4
        with:
          images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
      
      - name: Build and push Docker image
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Deploy to production
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.PROD_HOST }}
          username: ${{ secrets.PROD_USER }}
          key: ${{ secrets.PROD_SSH_KEY }}
          script: |
            cd /app/quiz-generator
            docker-compose pull
            docker-compose up -d
            docker-compose exec backend npx prisma migrate deploy

      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        with:
          status: ${{ job.status }}
          text: 'Deployment completed!'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
        if: always()
```

---

### Environment Setup

**Production .env:**
```bash
# Application
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://quiz-generator.example.com
BACKEND_URL=https://api.quiz-generator.example.com

# Database
DATABASE_URL=postgresql://user:${SECURE_PASSWORD}@db.example.com:5432/quiz_gen

# Redis
REDIS_URL=redis://redis.example.com:6379

# AI Services
ANTHROPIC_API_KEY=${ANTHROPIC_KEY}
OPENAI_API_KEY=${OPENAI_KEY}

# Narao Integration
NARAO_API_URL=https://api.narao.platform/v1
NARAO_API_KEY=${NARAO_KEY}

# Security
JWT_SECRET=${RANDOM_SECRET_256_BITS}
CORS_ORIGIN=https://quiz-generator.example.com

# Monitoring
SENTRY_DSN=${SENTRY_DSN}
LOG_LEVEL=info

# Email (future)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=${EMAIL_USER}
SMTP_PASS=${EMAIL_PASS}
```

---

## Monitoring & Analytics

### Application Monitoring (Sentry)

```typescript
import * as Sentry from "@sentry/node";
import * as Tracing from "@sentry/tracing";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  
  // Performance monitoring
  tracesSampleRate: 1.0,
  
  // Error filtering
  beforeSend(event, hint) {
    // Don't send 404s
    if (event.exception?.values?.[0]?.type === 'NotFoundError') {
      return null;
    }
    return event;
  },
  
  integrations: [
    new Tracing.Integrations.Express({ app }),
    new Tracing.Integrations.Postgres(),
  ],
});

// Request handler
app.use(Sentry.Handlers.requestHandler());

// Tracing handler
app.use(Sentry.Handlers.tracingHandler());

// Error handler (must be after all other middleware)
app.use(Sentry.Handlers.errorHandler());
```

---

### Custom Analytics

```typescript
import Analytics from 'analytics-node';

const analytics = new Analytics(process.env.SEGMENT_WRITE_KEY);

// Track quiz generation
export function trackQuizGenerated(quiz: Quiz) {
  analytics.track({
    userId: quiz.tutor_id,
    event: 'Quiz Generated',
    properties: {
      quiz_id: quiz.quiz_id,
      jlpt_level: quiz.jlpt_level,
      question_count: quiz.total_questions,
      difficulty: quiz.difficulty,
      ai_model: quiz.generation_config.model,
      generation_time_ms: quiz.generation_config.generation_time_ms
    }
  });
}

// Track publishing
export function trackQuizPublished(quiz: Quiz, assignmentId: string, studentsCount: number) {
  analytics.track({
    userId: quiz.tutor_id,
    event: 'Quiz Published',
    properties: {
      quiz_id: quiz.quiz_id,
      assignment_id: assignmentId,
      students_notified: studentsCount,
      platform: 'narao'
    }
  });
}

// Track errors
export function trackError(error: Error, context: any) {
  analytics.track({
    event: 'Error Occurred',
    properties: {
      error_message: error.message,
      error_stack: error.stack,
      context
    }
  });
}
```

---

### Logging

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    // Write to all logs
    new winston.transports.File({ filename: 'logs/combined.log' }),
    
    // Write errors to separate file
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error' 
    }),
  ],
});

// Console logging in development
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }));
}

export default logger;

// Usage
logger.info('Quiz generated', { quiz_id: quiz.id, tutor_id: user.id });
logger.error('AI generation failed', { error: error.message, params });
logger.warn('Rate limit approaching', { user_id: user.id, requests: count });
```

---

## Troubleshooting

### Common Issues & Solutions

#### 1. Japanese Text Display Issues

**Problem:** Japanese characters appear as boxes or garbled text

**Diagnosis:**
```bash
# Check font installation
fc-list | grep "Noto Sans"

# Verify browser console
# Look for font loading errors
```

**Solution:**
```css
/* Ensure fonts are loaded */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap');

/* Apply to all Japanese text */
body {
  font-family: 'Inter', 'Noto Sans JP', sans-serif;
}

.japanese-text {
  font-family: 'Noto Sans JP', sans-serif;
  font-feature-settings: "palt" 1; /* Proportional alternates */
}
```

---

#### 2. AI Generation Timeout

**Problem:** Quiz generation stalls or times out

**Diagnosis:**
```typescript
// Add detailed logging
logger.info('Starting generation', { params });

const startTime = Date.now();
try {
  const result = await generateQuestions(params);
  logger.info('Generation complete', { 
    duration: Date.now() - startTime,
    questionCount: result.questions.length 
  });
} catch (error) {
  logger.error('Generation failed', { 
    duration: Date.now() - startTime,
    error: error.message 
  });
}
```

**Solutions:**
1. **Increase timeout:**
```typescript
const message = await anthropic.messages.create({
  // ... other params
  timeout: 90000, // 90 seconds
});
```

2. **Reduce complexity:**
- Lower number of questions
- Simplify custom instructions
- Use lower difficulty setting

3. **Retry logic:**
```typescript
async function generateWithRetry(params: any, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await generateQuestions(params);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      logger.warn(`Generation attempt ${i + 1} failed, retrying...`);
      await sleep(2000 * (i + 1)); // Exponential backoff
    }
  }
}
```

---

#### 3. Database Connection Issues

**Problem:** "Connection terminated unexpectedly" errors

**Diagnosis:**
```bash
# Check database status
docker-compose ps db

# View database logs
docker-compose logs db

# Test connection
psql -h localhost -U user -d quiz_gen
```

**Solutions:**

1. **Connection pooling:**
```typescript
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  connection_limit = 10
  pool_timeout = 2
}
```

2. **Reconnection logic:**
```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: ['warn', 'error'],
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
```

---

#### 4. Narao API Integration Failures

**Problem:** Publishing to Narao fails silently or with errors

**Diagnosis:**
```typescript
// Add detailed request/response logging
try {
  const response = await fetch(naraoUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    logger.error('Narao API error', {
      status: response.status,
      statusText: response.statusText,
      data
    });
  }
  
  return data;
} catch (error) {
  logger.error('Narao request failed', {
    error: error.message,
    url: naraoUrl
  });
  throw error;
}
```

**Solutions:**

1. **Validate payload:**
```typescript
const naraoSchema = z.object({
  title: z.string().min(1),
  questions: z.array(z.object({
    question_id: z.string(),
    type: z.string(),
    content: z.object({})
  })).min(1),
  settings: z.object({})
});

// Validate before sending
naraoSchema.parse(payload);
```

2. **Add retry mechanism:**
```typescript
async function publishWithRetry(quiz: Quiz, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await naraoClient.publishQuiz(quiz);
    } catch (error) {
      if (attempt === maxRetries || !isRetryableError(error)) {
        throw error;
      }
      
      await sleep(1000 * attempt);
    }
  }
}

function isRetryableError(error: any): boolean {
  return error.status >= 500 || error.code === 'ETIMEDOUT';
}
```

---

#### 5. Memory Leaks

**Problem:** Backend memory usage grows over time

**Diagnosis:**
```typescript
// Monitor memory
setInterval(() => {
  const usage = process.memoryUsage();
  logger.info('Memory usage', {
    rss: `${Math.round(usage.rss / 1024 / 1024)}MB`,
    heapUsed: `${Math.round(usage.heapUsed / 1024 / 1024)}MB`,
    heapTotal: `${Math.round(usage.heapTotal / 1024 / 1024)}MB`
  });
}, 60000); // Every minute
```

**Solutions:**

1. **Proper cleanup:**
```typescript
// Close database connections
await prisma.$disconnect();

// Clear event listeners
eventEmitter.removeAllListeners();

// Clear intervals/timeouts
clearInterval(intervalId);
```

2. **Stream large responses:**
```typescript
// Instead of loading all questions into memory
const questions = await prisma.question.findMany({
  where: { quiz_id }
});

// Stream them
const questionStream = await prisma.question.findMany({
  where: { quiz_id },
  cursor: { id: lastId },
  take: 100
});
```

---

## Future Enhancements

### Phase 2: Advanced Features

#### 1. Intelligent Question Bank
- **Auto-categorization**: AI tags questions by grammar point, vocabulary level
- **Difficulty calibration**: Adjust based on student performance data from Narao
- **Smart search**: Natural language queries ("Find particle questions for N4")
- **Collaborative library**: Share questions with other tutors

#### 2. Analytics Dashboard
```typescript
interface AnalyticsDashboard {
  // Quiz performance
  averageScore: number;
  completionRate: number;
  timeOnTask: number;
  
  // Question analytics
  questionDifficulty: {
    question_id: string;
    correct_rate: number;
    average_time: number;
  }[];
  
  // Student insights (from Narao)
  commonMistakes: {
    question_id: string;
    wrong_answer: string;
    frequency: number;
  }[];
  
  // Trends
  performanceOverTime: {
    date: string;
    average_score: number;
  }[];
}
```

#### 3. Multimedia Support
- Upload images for context
- Embed audio for listening comprehension
- Video integration for cultural context
- Kanji stroke order animations

#### 4. Adaptive Learning
```typescript
// AI suggests next topics based on student performance
interface AdaptiveSuggestion {
  recommendedTopic: string;
  reason: string;
  difficulty: number;
  estimatedTime: number;
}

async function getNextQuizSuggestion(studentId: string): Promise<AdaptiveSuggestion> {
  // Fetch student performance from Narao
  const performance = await naraoClient.getStudentAnalytics(studentId);
  
  // Analyze weak areas
  const weakAreas = analyzeWeaknesses(performance);
  
  // Generate AI suggestion
  const prompt = `Based on this student's performance:
    ${JSON.stringify(weakAreas)}
    
    Suggest the next quiz topic and difficulty level.`;
  
  const suggestion = await claude.suggest(prompt);
  
  return suggestion;
}
```

---

### Phase 3: Mobile Applications

**React Native App:**
- Offline quiz creation
- Camera-based kanji input
- Voice recording for listening questions
- Push notifications
- Sync with web platform

---

### Phase 4: Collaboration Features

- **Team workspaces**: Share quizzes with teaching team
- **Peer review**: Get feedback before publishing
- **Version control**: Track changes to quizzes
- **Comments**: Discuss questions with colleagues

---

## Appendices

### A. Keyboard Shortcuts

```typescript
// Implement keyboard shortcuts for power users
export const keyboardShortcuts = {
  'cmd+s': 'Save draft',
  'cmd+enter': 'Generate questions',
  'cmd+shift+p': 'Publish to Narao',
  'cmd+e': 'Edit selected question',
  'cmd+d': 'Duplicate question',
  'cmd+delete': 'Delete selected',
  'esc': 'Close modal',
  'cmd+z': 'Undo',
  'cmd+shift+z': 'Redo',
  'cmd+f': 'Search questions',
  'cmd+/': 'Show shortcuts'
};

// Implementation
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.metaKey && e.key === 's') {
      e.preventDefault();
      saveDraft();
    }
    // ... other shortcuts
  };
  
  document.addEventListener('keydown', handleKeyPress);
  return () => document.removeEventListener('keydown', handleKeyPress);
}, []);
```

---

### B. Browser Support

**Supported Browsers:**
- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Opera: 76+

**Not Supported:**
- Internet Explorer (any version)
- Chrome < 90
- Safari < 14

**Required Features:**
- ES2020 support
- CSS Grid
- Flexbox
- Web Fonts (WOFF2)
- LocalStorage
- Fetch API

---

### C. Accessibility Checklist

- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] ARIA labels on icons
- [ ] Alt text on images
- [ ] Color contrast 4.5:1 minimum
- [ ] Screen reader tested
- [ ] Form validation announced
- [ ] Error messages clear
- [ ] Skip to main content link
- [ ] No keyboard traps
- [ ] Heading hierarchy logical
- [ ] Reduced motion support

---

### D. Performance Budget

**Page Load Targets:**
- First Contentful Paint: < 1.8s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- First Input Delay: < 100ms
- Cumulative Layout Shift: < 0.1

**Asset Size Limits:**
- JavaScript bundle: < 200KB (gzipped)
- CSS bundle: < 50KB (gzipped)
- Initial page HTML: < 30KB
- Fonts: < 100KB total
- Images: WebP format, max 200KB each

---

### E. Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:watch   # Watch mode
npm run lint         # Run ESLint
npm run format       # Run Prettier
npm run type-check   # TypeScript check

# Database
npx prisma generate  # Generate Prisma client
npx prisma migrate dev  # Run migrations (dev)
npx prisma migrate deploy  # Run migrations (prod)
npx prisma studio    # Open Prisma Studio
npx prisma db seed   # Seed database

# Docker
docker-compose up -d # Start all services
docker-compose down  # Stop all services
docker-compose logs  # View logs
docker-compose ps    # List services
docker-compose exec backend sh  # Shell into backend

# Production
npm run build:prod   # Production build
npm run start        # Start production server
npm run deploy       # Deploy to production
```

---

## Conclusion

This extended guide provides comprehensive coverage of:
- ✅ Complete testing strategy (unit, integration, E2E)
- ✅ Security best practices and implementation
- ✅ Production deployment with Docker
- ✅ CI/CD pipeline setup
- ✅ Monitoring and analytics
- ✅ Troubleshooting common issues
- ✅ Future enhancement roadmap
- ✅ Complete appendices and references

Combined with the main specification document, you now have everything needed to build and deploy a production-ready Japanese quiz generation system.

---

**Document Status:** Complete  
**Maintenance:** Update as new features are implemented  
**Feedback:** Welcome via project repository

*Happy coding! 🚀*
import React, { useState } from 'react';
import { Calendar, Users, GitBranch, Layers, CheckSquare, AlertCircle } from 'lucide-react';

const EMSProjectPlan = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const teamStructure = {
    frontend: {
      total: 15,
      teams: [
        {
          name: "Core UI Team",
          members: 4,
          lead: "Senior Frontend Dev",
          focus: ["Design System", "Component Library", "Layout Framework", "Routing"]
        },
        {
          name: "Dashboard & Analytics Team",
          members: 4,
          lead: "Frontend Architect",
          focus: ["CEO Dashboard", "Analytics Views", "Charts & Visualizations", "Real-time Updates"]
        },
        {
          name: "Employee Features Team",
          members: 4,
          lead: "Senior Frontend Dev",
          focus: ["Profile Management", "Attendance UI", "Leave Management", "Task Management"]
        },
        {
          name: "Communication & Collaboration Team",
          members: 3,
          lead: "Frontend Developer",
          focus: ["Chat Module", "Notifications", "Meeting Scheduler", "Announcements"]
        }
      ]
    },
    backend: {
      total: 11,
      teams: [
        {
          name: "Core Services Team",
          members: 3,
          lead: "Backend Architect",
          focus: ["Authentication", "Authorization", "User Management", "API Gateway"]
        },
        {
          name: "HR Operations Team",
          members: 3,
          lead: "Senior Backend Dev",
          focus: ["Attendance Service", "Leave Management", "Employee Onboarding", "HR Workflows"]
        },
        {
          name: "Project & Tasks Team",
          members: 3,
          lead: "Senior Backend Dev",
          focus: ["Task Management", "Project Tracking", "Progress Monitoring", "GitHub Integration"]
        },
        {
          name: "Integration & AI Team",
          members: 2,
          lead: "Backend Developer",
          focus: ["LLM Integration", "Email Service", "External APIs", "Notifications"]
        }
      ]
    }
  };

  const phases = [
    {
      phase: "Phase 1: Foundation",
      duration: "Month 1-2",
      milestones: [
        "Requirements finalization & design workshops",
        "Architecture design & tech stack setup",
        "Development environment setup",
        "Design system & component library",
        "Database schema design",
        "API contract definition",
        "Authentication & authorization framework",
        "CI/CD pipeline setup"
      ]
    },
    {
      phase: "Phase 2: Core Development",
      duration: "Month 3-5",
      milestones: [
        "Employee profile management",
        "Attendance system (check-in/out)",
        "Leave management module",
        "Task & project management",
        "Team & hierarchy management",
        "Basic dashboard implementation",
        "Role-based access control",
        "Unit & integration testing"
      ]
    },
    {
      phase: "Phase 3: Advanced Features",
      duration: "Month 5-6",
      milestones: [
        "Meeting scheduler & calendar",
        "Complaints/issue management",
        "Real-time chat module",
        "Notification system",
        "Progress tracking & reporting",
        "Points & badge system",
        "GitHub integration",
        "Email integration"
      ]
    },
    {
      phase: "Phase 4: Analytics & AI",
      duration: "Month 6-7",
      milestones: [
        "Advanced analytics dashboard",
        "LLM integration for insights",
        "Performance analytics",
        "Predictive analytics",
        "Custom reports generation",
        "Data export functionality",
        "API documentation",
        "Performance optimization"
      ]
    },
    {
      phase: "Phase 5: Testing & Deployment",
      duration: "Month 7-8",
      milestones: [
        "Comprehensive system testing",
        "Security audit & penetration testing",
        "Load & performance testing",
        "User acceptance testing (UAT)",
        "Bug fixes & refinements",
        "Documentation completion",
        "Training materials preparation",
        "Production deployment & monitoring"
      ]
    }
  ];

  const integrations = [
    {
      category: "Authentication & Identity",
      items: [
        {
          name: "Auth0 / Okta",
          purpose: "Enterprise SSO, OAuth 2.0, MFA",
          priority: "Critical",
          implementation: "Use Auth0 SDK for JWT management, role-based access"
        },
        {
          name: "Azure AD / Google Workspace",
          purpose: "Corporate directory sync",
          priority: "High",
          implementation: "SCIM protocol for user provisioning"
        }
      ]
    },
    {
      category: "Communication",
      items: [
        {
          name: "SendGrid / AWS SES",
          purpose: "Transactional emails",
          priority: "Critical",
          implementation: "Email templates, delivery tracking, bounce handling"
        },
        {
          name: "Twilio / Firebase Cloud Messaging",
          purpose: "SMS & push notifications",
          priority: "High",
          implementation: "Multi-channel notification delivery"
        },
        {
          name: "Slack API",
          purpose: "Team notifications & alerts",
          priority: "Medium",
          implementation: "Webhook integration for critical updates"
        }
      ]
    },
    {
      category: "Project Management",
      items: [
        {
          name: "GitHub API",
          purpose: "PR tracking, commit history",
          priority: "High",
          implementation: "OAuth App, webhooks for real-time updates"
        },
        {
          name: "Jira API",
          purpose: "Issue tracking sync (optional)",
          priority: "Low",
          implementation: "REST API for bidirectional sync"
        }
      ]
    },
    {
      category: "AI & Analytics",
      items: [
        {
          name: "OpenAI API / Claude API",
          purpose: "Performance insights, recommendations",
          priority: "High",
          implementation: "Async processing, prompt engineering, caching"
        },
        {
          name: "Mixpanel / Amplitude",
          purpose: "User behavior analytics",
          priority: "Medium",
          implementation: "Event tracking, funnel analysis"
        }
      ]
    },
    {
      category: "Infrastructure",
      items: [
        {
          name: "AWS S3 / Cloudinary",
          purpose: "File storage (profiles, documents)",
          priority: "Critical",
          implementation: "Pre-signed URLs, CDN delivery"
        },
        {
          name: "Redis / ElastiCache",
          purpose: "Caching & session management",
          priority: "Critical",
          implementation: "Cache-aside pattern, pub/sub for real-time"
        },
        {
          name: "DataDog / New Relic",
          purpose: "Monitoring & observability",
          priority: "High",
          implementation: "APM, logs, metrics, alerts"
        }
      ]
    }
  ];

  const bestPractices = [
    {
      category: "Architecture",
      practices: [
        "Microservices architecture with API Gateway (Kong/AWS API Gateway)",
        "Event-driven architecture using message queues (RabbitMQ/AWS SQS)",
        "CQRS pattern for read-heavy operations (dashboards, reports)",
        "Database per service pattern with eventual consistency",
        "Backend for Frontend (BFF) pattern for different client types"
      ]
    },
    {
      category: "Development",
      practices: [
        "Monorepo with Nx/Turborepo for code sharing",
        "Feature flag system (LaunchDarkly/custom) for gradual rollouts",
        "Comprehensive API documentation with Swagger/OpenAPI",
        "GraphQL for complex data fetching (consider Apollo)",
        "WebSocket/Server-Sent Events for real-time features"
      ]
    },
    {
      category: "Testing",
      practices: [
        "80% unit test coverage (Jest, React Testing Library)",
        "E2E testing with Playwright/Cypress for critical flows",
        "Contract testing for microservices (Pact)",
        "Load testing with k6/Artillery before production",
        "Security scanning with SonarQube/Snyk in CI/CD"
      ]
    },
    {
      category: "DevOps",
      practices: [
        "Infrastructure as Code (Terraform/CloudFormation)",
        "Blue-green deployment for zero-downtime releases",
        "Automated database migrations (Flyway/Liquibase)",
        "Container orchestration with Kubernetes/ECS",
        "Centralized logging (ELK Stack/CloudWatch)"
      ]
    },
    {
      category: "Security",
      practices: [
        "OWASP Top 10 compliance checks",
        "API rate limiting & DDoS protection (Cloudflare)",
        "Data encryption at rest (AES-256) and in transit (TLS 1.3)",
        "Regular security audits & penetration testing",
        "Audit logging for compliance (SOC 2, GDPR considerations)"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Employee Management System</h1>
          <p className="text-slate-600 text-lg">8-Month Enterprise Implementation Plan</p>
          <div className="flex gap-6 mt-6">
            <div className="flex items-center gap-2 text-slate-700">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="font-semibold">26 Developers</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-5 h-5 text-green-500" />
              <span className="font-semibold">8 Months</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Layers className="w-5 h-5 text-purple-500" />
              <span className="font-semibold">5 Phases</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="flex border-b overflow-x-auto">
            {['overview', 'teams', 'timeline', 'integrations', 'best-practices'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">Project Overview</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-blue-900 mb-3 text-lg">Team Composition</h3>
                      <ul className="space-y-2 text-slate-700">
                        <li>• Frontend Team: 15 developers (4 sub-teams)</li>
                        <li>• Backend Team: 11 developers (4 sub-teams)</li>
                        <li>• Project Manager: 1</li>
                        <li>• QA Engineers: 3-4 (recommended)</li>
                        <li>• DevOps Engineer: 1-2 (recommended)</li>
                        <li>• UI/UX Designer: 2 (recommended)</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-green-900 mb-3 text-lg">Key Deliverables</h3>
                      <ul className="space-y-2 text-slate-700">
                        <li>• Role-based dashboards (CEO, TL, Dev)</li>
                        <li>• Attendance & leave management</li>
                        <li>• Task & project tracking</li>
                        <li>• Real-time chat & notifications</li>
                        <li>• Analytics & AI insights</li>
                        <li>• GitHub integration</li>
                        <li>• Mobile-responsive UI</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-yellow-900 mb-2">Critical Success Factors</h3>
                      <ul className="space-y-1 text-slate-700">
                        <li>• Clear sprint planning with 2-week sprints</li>
                        <li>• Daily standups per sub-team + weekly sync</li>
                        <li>• Code reviews mandatory (2 approvals)</li>
                        <li>• Automated testing in CI/CD pipeline</li>
                        <li>• Regular stakeholder demos (bi-weekly)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'teams' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Users className="w-7 h-7 text-blue-500" />
                    Frontend Team Structure (15 Members)
                  </h2>
                  <div className="grid gap-4">
                    {teamStructure.frontend.teams.map((team, idx) => (
                      <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-5">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-blue-900">{team.name}</h3>
                            <p className="text-sm text-slate-600">{team.lead} • {team.members} developers</p>
                          </div>
                          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            Team {idx + 1}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {team.focus.map((item, i) => (
                            <span key={i} className="bg-white text-blue-700 px-3 py-1 rounded-full text-sm border border-blue-200">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <GitBranch className="w-7 h-7 text-green-500" />
                    Backend Team Structure (11 Members)
                  </h2>
                  <div className="grid gap-4">
                    {teamStructure.backend.teams.map((team, idx) => (
                      <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-5">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-green-900">{team.name}</h3>
                            <p className="text-sm text-slate-600">{team.lead} • {team.members} developers</p>
                          </div>
                          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            Team {idx + 1}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {team.focus.map((item, i) => (
                            <span key={i} className="bg-white text-green-700 px-3 py-1 rounded-full text-sm border border-green-200">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <h3 className="font-bold text-purple-900 mb-4 text-lg">Collaboration Model</h3>
                  <div className="space-y-3 text-slate-700">
                    <p><strong>Sprint Duration:</strong> 2 weeks (16 sprints total)</p>
                    <p><strong>Code Review:</strong> Cross-team reviews encouraged, minimum 2 approvals</p>
                    <p><strong>Integration Points:</strong> Weekly integration meetings between frontend & backend leads</p>
                    <p><strong>Documentation:</strong> Each team maintains API docs, component library, and architecture decisions</p>
                    <p><strong>Pair Programming:</strong> Recommended for complex features and knowledge transfer</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Calendar className="w-7 h-7 text-purple-500" />
                  8-Month Development Timeline
                </h2>
                {phases.map((phase, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-lg">{phase.phase}</h3>
                        <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                          {phase.duration}
                        </span>
                      </div>
                    </div>
                    <div className="bg-white p-5">
                      <h4 className="font-semibold text-slate-700 mb-3">Key Milestones:</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {phase.milestones.map((milestone, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckSquare className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-700">{milestone}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="bg-slate-100 p-6 rounded-lg">
                  <h3 className="font-bold text-slate-800 mb-3">Sprint Breakdown</h3>
                  <p className="text-slate-700 mb-2">Total: 16 two-week sprints across 8 months</p>
                  <ul className="space-y-2 text-slate-700">
                    <li>• <strong>Sprints 1-4:</strong> Foundation & Core Setup</li>
                    <li>• <strong>Sprints 5-10:</strong> Core Development & Integration</li>
                    <li>• <strong>Sprints 11-12:</strong> Advanced Features</li>
                    <li>• <strong>Sprints 13-14:</strong> Analytics & AI Implementation</li>
                    <li>• <strong>Sprints 15-16:</strong> Testing, Deployment & Training</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Integration Strategy & Best Practices</h2>
                {integrations.map((category, idx) => (
                  <div key={idx}>
                    <h3 className="font-bold text-lg text-slate-800 mb-4 pb-2 border-b-2 border-slate-200">
                      {category.category}
                    </h3>
                    <div className="space-y-4">
                      {category.items.map((item, i) => (
                        <div key={i} className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-slate-800 text-lg">{item.name}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                              item.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {item.priority}
                            </span>
                          </div>
                          <p className="text-slate-600 mb-2"><strong>Purpose:</strong> {item.purpose}</p>
                          <p className="text-slate-700 text-sm"><strong>Implementation:</strong> {item.implementation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'best-practices' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Enterprise Best Practices</h2>
                {bestPractices.map((category, idx) => (
                  <div key={idx} className="bg-white border-l-4 border-blue-500 rounded-lg p-6">
                    <h3 className="font-bold text-xl text-slate-800 mb-4">{category.category}</h3>
                    <ul className="space-y-3">
                      {category.practices.map((practice, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                            {i + 1}
                          </div>
                          <span className="text-slate-700">{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4">Additional Recommendations</h3>
                  <div className="space-y-3 text-white/95">
                    <p>• <strong>Documentation:</strong> Maintain Confluence/Notion wiki for architecture decisions (ADRs)</p>
                    <p>• <strong>Communication:</strong> Use Slack/Teams with dedicated channels per team</p>
                    <p>• <strong>Version Control:</strong> Git flow with main, develop, feature/* branches</p>
                    <p>• <strong>Code Quality:</strong> ESLint, Prettier, Husky pre-commit hooks</p>
                    <p>• <strong>Performance:</strong> Lighthouse CI checks, bundle size monitoring</p>
                    <p>• <strong>Accessibility:</strong> WCAG 2.1 AA compliance with automated tests</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMSProjectPlan;
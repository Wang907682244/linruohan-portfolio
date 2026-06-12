import { useEffect, useMemo, useState } from "react";
import portfolio from "./data/portfolio.json";

const navItems = [
  { label: "首页", href: "#home" },
  { label: "教育背景", href: "#education" },
  { label: "项目经历", href: "#projects" },
  { label: "科研论文", href: "#research" },
  { label: "获奖经历", href: "#awards" },
  { label: "联系方式", href: "#contact" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedResearch, setExpandedResearch] = useState(0);
  const [copiedKey, setCopiedKey] = useState("");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "全部") return portfolio.projects;
    return portfolio.projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.classList.toggle("modal-open", Boolean(selectedProject));

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [selectedProject]);

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      window.location.href = value.includes("@") ? `mailto:${value}` : `tel:${value.replaceAll("-", "")}`;
    }
  };

  return (
    <>
      <Header />
      <main>
        <Hero profile={portfolio.profile} />
        <Education items={portfolio.education} />
        <Skills items={portfolio.skills} />
        <Projects
          categories={portfolio.projectCategories}
          projects={filteredProjects}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />
        <Research
          items={portfolio.research}
          expandedIndex={expandedResearch}
          onToggle={setExpandedResearch}
        />
        <Awards items={portfolio.awards} />
        <Experience items={portfolio.experiences} />
        <Summary
          directions={portfolio.portfolioDirections}
          evaluation={portfolio.selfEvaluation}
        />
        <Contact
          contacts={portfolio.contacts}
          onCopy={copyText}
          copiedKey={copiedKey}
        />
      </main>
      <Footer />
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="主导航">
        <a className="brand" href="#home" aria-label="回到首页">
          <span className="brand-mark">林</span>
          <span>林若涵作品集</span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero({ profile }) {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="home-title">
      <div className="hero-content">
        <p className="eyebrow">Visual Communication Portfolio</p>
        <h1 id="home-title">{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="intent-list" aria-label="求职意向">
          {profile.intentions.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="hero-actions" aria-label="快捷入口">
          <a className="button primary" href="#projects">查看作品项目</a>
          <a className="button secondary" href="#contact">联系我</a>
        </div>
        <div className="stats-grid" aria-label="概览数据">
          {profile.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-visual" aria-label="个人展示">
        <img src={profile.heroImage} alt="视觉传达设计作品集主视觉" />
        <div className="profile-card">
          <img src={profile.avatar} alt={`${profile.name} 的头像占位`} />
          <div>
            <strong>{profile.school}</strong>
            <span>{profile.location} / {profile.email}</span>
          </div>
        </div>
      </div>
      <div className="fact-grid" aria-label="基本信息">
        {profile.facts.map((fact) => (
          <div className="fact-item" key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, titleId }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

function Education({ items }) {
  return (
    <section className="section-shell" id="education" aria-labelledby="education-title">
      <SectionHeading
        eyebrow="Education"
        title="教育背景"
        titleId="education-title"
        description="从本科到研究生阶段持续聚焦视觉传达设计，形成了较完整的专业基础与设计研究能力。"
      />
      <div className="education-grid">
        {items.map((item) => (
          <article className="info-card" key={`${item.school}-${item.degree}`}>
            <div className="project-meta">
              <span>{item.period}</span>
              <span>{item.college}</span>
            </div>
            <h3>{item.school}</h3>
            <strong>{item.degree}</strong>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills({ items }) {
  return (
    <section className="section-shell" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        eyebrow="Skills"
        title="专业技能"
        titleId="skills-title"
        description="覆盖品牌视觉、平面设计、新媒体视觉、包装文创与 UI 视觉设计，能够完成从概念到落地的完整输出。"
      />
      <div className="skill-grid">
        {items.map((skill) => (
          <article className="skill-card" key={skill.title}>
            <h3>{skill.title}</h3>
            <div className="tech-list">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({
  categories,
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) {
  return (
    <section className="section-shell" id="projects" aria-labelledby="projects-title">
      <SectionHeading
        eyebrow="Projects"
        title="项目经历"
        titleId="projects-title"
        description="代表项目覆盖地域文化品牌视觉、冰雪文创包装、展览视觉、新媒体物料与 UI 视觉设计。"
      />
      <div className="filter-bar" aria-label="项目分类筛选">
        {categories.map((category) => (
          <button
            className={category === activeCategory ? "filter active" : "filter"}
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <img src={project.image} alt={`${project.title} 缩略图`} />
            <div className="project-body">
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.period}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tech-list">
                {project.tech.slice(0, 3).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <button
                className="text-button"
                type="button"
                onClick={() => onSelectProject(project)}
              >
                查看详情
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Research({ items, expandedIndex, onToggle }) {
  return (
    <section className="section-shell" id="research" aria-labelledby="research-title">
      <SectionHeading
        eyebrow="Research"
        title="科研与论文"
        titleId="research-title"
        description="研究方向聚焦哈尔滨冰雪文化符号、城市品牌视觉设计与地域文化传播。"
      />
      <div className="research-list">
        {items.map((item, index) => {
          const isOpen = expandedIndex === index;
          return (
            <article className={isOpen ? "research-item open" : "research-item"} key={item.title}>
              <button type="button" onClick={() => onToggle(isOpen ? -1 : index)}>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.role} / {item.period}</small>
                </span>
                <span className="status">{item.status}</span>
              </button>
              {isOpen && <p>{item.summary}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Awards({ items }) {
  return (
    <section className="section-shell" id="awards" aria-labelledby="awards-title">
      <SectionHeading
        eyebrow="Awards"
        title="获奖经历"
        titleId="awards-title"
        description="整理设计竞赛、学术成果展、学生干部与毕业设计等阶段性成果。"
      />
      <div className="timeline">
        {items.map((item) => (
          <article className="timeline-item" key={`${item.title}-${item.period}`}>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <div className="project-meta">
                <span>{item.level}</span>
                <span>{item.period}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience({ items }) {
  return (
    <section className="section-shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading
        eyebrow="Experience"
        title="校园与实习经历"
        titleId="experience-title"
        description="在学院宣传工作与文化传媒实习中积累了多场景视觉设计和沟通执行经验。"
      />
      <div className="experience-grid">
        {items.map((item) => (
          <article className="info-card" key={`${item.title}-${item.period}`}>
            <div className="project-meta">
              <span>{item.type}</span>
              <span>{item.period}</span>
            </div>
            <h3>{item.title}</h3>
            <strong>{item.role}</strong>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Summary({ directions, evaluation }) {
  return (
    <section className="section-shell summary-section" aria-labelledby="summary-title">
      <SectionHeading
        eyebrow="Portfolio"
        title="作品集方向与自我评价"
        titleId="summary-title"
        description="作品集重点呈现文化主题设计、品牌系统、平面物料、文创包装与数字界面设计能力。"
      />
      <div className="summary-grid">
        <article className="info-card">
          <h3>作品集方向</h3>
          <div className="tech-list">
            {directions.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
        <article className="info-card">
          <h3>自我评价</h3>
          <p>{evaluation}</p>
        </article>
      </div>
    </section>
  );
}

function Contact({ contacts, onCopy, copiedKey }) {
  return (
    <section className="section-shell contact-section" id="contact" aria-labelledby="contact-title">
      <SectionHeading
        eyebrow="Contact"
        title="联系方式"
        titleId="contact-title"
        description="欢迎联系沟通视觉设计、品牌设计、文创设计、新媒体视觉与 UI 视觉设计相关机会。"
      />
      <div className="contact-grid">
        {contacts.map((contact) => (
          <article className="contact-card" key={contact.platform}>
            <span>{contact.platform}</span>
            <strong>{contact.text}</strong>
            {contact.copy ? (
              <button type="button" onClick={() => onCopy(contact.text, contact.platform)}>
                {copiedKey === contact.platform ? "已复制" : contact.copyLabel}
              </button>
            ) : (
              <a href={contact.href} target="_blank" rel="noreferrer">
                查看信息
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="close-button" type="button" onClick={onClose} aria-label="关闭详情">
          ×
        </button>
        <img src={project.image} alt={`${project.title} 项目图片`} />
        <div className="modal-content">
          <div className="project-meta">
            <span>{project.category}</span>
            <span>{project.period}</span>
          </div>
          <h2 id="modal-title">{project.title}</h2>
          <p>{project.details}</p>
          <dl>
            <div>
              <dt>项目角色</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>设计成果</dt>
              <dd>{project.results}</dd>
            </div>
          </dl>
          <div className="tech-list">
            {project.tech.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <a className="button primary modal-link" href={project.link} target="_blank" rel="noreferrer">
            查看作品占位链接
          </a>
        </div>
      </section>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 林若涵个人作品集。视觉传达设计 / 品牌设计 / 文创设计 / UI视觉设计。</span>
    </footer>
  );
}

export default App;

import SectionHeading from './SectionHeading.jsx';

const base = import.meta.env.BASE_URL;

const topics = ['JavaScript', 'HTML', 'CSS', 'React', 'Git', 'GitHub', 'Node.js'];

export default function Courses() {
  return (
    <section className="content-section courses-section page-shell" id="cursos" aria-labelledby="courses-title">
      <SectionHeading
        label="Aprendizado"
        title="Cursos que fiz"
        description="Formações que fazem parte da minha trajetória como desenvolvedor."
        headingId="courses-title"
      />

      <article className="course-card">
        <div className="course-brand" aria-label="Digital College">
          <img src={`${base}images/digitalCollegeIcon.png`} alt="" />
        </div>
        <div className="course-copy">
          <p className="course-kicker">Digital College</p>
          <h3>Desenvolvimento Full Stack</h3>
          <p className="course-description">Curso com conteúdos de desenvolvimento web no front-end e no back-end.</p>
          <ul className="course-topics" aria-label="Conteúdos estudados">
            {topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
          <a className="course-link" href="https://digitalcollege.com.br" target="_blank" rel="noreferrer">
            Conhecer a Digital College <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="course-sticker" aria-hidden="true">FS</span>
      </article>
    </section>
  );
}

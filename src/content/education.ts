// Education and certificates, carried over verbatim from the previous site.

export type Study = { school: string; detail: string }

export const education: Study[] = [
  {
    school: 'Posts and Telecommunications Institute of Technology',
    detail: 'Computer Science with dual focus in Artificial Intelligence',
  },
]

export type Certificate = {
  title: string
  issuer?: string
  note?: string
  href: string
}

export const certificates: Certificate[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/specialization/certificate/598BM2AVZMJB',
  },
  {
    title: 'Introduction to Data Engineering',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/certificate/R5AJFUBQ54BP',
  },
  {
    title: 'Python Project for Data Engineering',
    issuer: 'Coursera',
    href: 'https://www.coursera.org/account/accomplishments/certificate/74NHNB4D5CUS',
  },
]

export const publication = {
  venue: 'The 15th IEEE International Conference on Knowledge and Systems Engineering (KSE2023)',
  authors:
    'Nguyen Van Giang, Nguyen Minh Son, Kieu Anh Van, Tran Cat Khanh, Pham Ngoc Minh, Dinh Viet Sang',
  title: 'One-stage Robotic Grasp Detection',
  href: 'https://drive.google.com/file/d/1MUMNBPvSr69QhekBXYdfEw6rRptVOYIF/view?usp=sharing',
}

# 장인우 포트폴리오

B2B 제품 기획, 업무 자동화, AI 서비스 개발 프로젝트를 소개합니다. 지원서와 이력서에는 아래 한국어 홈 주소를 사용합니다.

**[공식 포트폴리오](https://inwoo-jang.github.io/inwoo-portfolio/)** · [English](https://inwoo-jang.github.io/inwoo-portfolio/en/edition/)

## 둘러보기

- [프로젝트](https://inwoo-jang.github.io/inwoo-portfolio/edition/work/)에서 실무·교육·팀·개인 프로젝트와 맡은 역할을 확인할 수 있습니다.
- [프로필](https://inwoo-jang.github.io/inwoo-portfolio/edition/profile/)에는 경력과 교육을, [일하는 방식](https://inwoo-jang.github.io/inwoo-portfolio/edition/practice/)에는 기획 과정에서 내린 결정을 담았습니다.
- [Dev Notes](https://inwoo-jang.github.io/inwoo-portfolio/edition/journal/)에는 직접 구현하고 검증하면서 남긴 기록을 모았습니다.

## 저장소와 버전

| 위치 | 역할 |
| --- | --- |
| 이 저장소 (`inwoo-jang/inwoo-portfolio`) | 공식 공개·배포 저장소. GitHub Pages가 `main` 브랜치 루트의 V2 정적 사이트를 제공합니다. |
| `inwoo-portfolio-v2` | V2의 Next.js 소스와 디자인 검토용 Storybook을 관리하는 로컬 개발 저장소입니다. |
| [이전 포트폴리오](https://inwoo-jang.github.io/inwoo-portfolio/old/) | 구버전의 한국어·영어 페이지, 프로젝트, 데모를 보관합니다. |

예전에 공유한 `/edition/?menu=language-pair` 주소도 공식 한국어 홈으로 연결됩니다.

## 개발과 배포

V2 소스를 수정할 때는 `inwoo-portfolio-v2`에서 `npm run typecheck`로 확인한 뒤 `NEXT_PUBLIC_BASE_PATH=/inwoo-portfolio npm run build`로 정적 파일을 생성합니다. 이 저장소에는 해당 빌드의 `out/` 내용을 게시합니다.

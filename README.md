# carloscharlesdev.cloud

[![CI do portfólio](https://github.com/CarlosCharlesdev/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/CarlosCharlesdev/portfolio/actions/workflows/ci.yml)
[![Deploy no GitHub Pages](https://github.com/CarlosCharlesdev/portfolio/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/CarlosCharlesdev/portfolio/actions/workflows/pages/pages-build-deployment)
[![Site no ar](https://img.shields.io/website?url=https%3A%2F%2Fcarloscharlesdev.cloud&label=site&up_message=no%20ar&down_message=fora%20do%20ar)](https://carloscharlesdev.cloud)
[![CSP sem unsafe-inline](https://img.shields.io/badge/CSP-sem%20unsafe--inline-2F6F68)](https://carloscharlesdev.cloud/notas/pipeline-ci-portfolio.html)
[![Dependabot](https://img.shields.io/badge/Dependabot-ativo-025E8C?logo=dependabot)](https://github.com/CarlosCharlesdev/portfolio/blob/main/.github/dependabot.yml)
[![security.txt](https://img.shields.io/badge/security.txt-publicado-2F6F68)](https://carloscharlesdev.cloud/.well-known/security.txt)

Portfólio de **Carlos Charles**, desenvolvedor de software em Porto Velho (RO), com foco em infraestrutura e segurança.

O tema muda sozinho com o horário (manhã, tarde e noite), em pixel art e com bastante café.

## Como é feito

- HTML, CSS e JavaScript puros, sem framework e sem build
- Publicado no GitHub Pages com domínio próprio
- Versões em português e inglês, com página de Notas

## Pipeline de CI

A cada push, o GitHub Actions roda quatro verificações:

| Job | Ferramenta | O que confere |
|---|---|---|
| HTML válido | html-validate | Erros de HTML e acessibilidade |
| Links | lychee | Links quebrados |
| Segredos | gitleaks | Senhas, tokens e chaves vazadas no histórico |
| Lighthouse | Lighthouse CI | Desempenho, acessibilidade, boas práticas e SEO |

A história completa está na nota [O pipeline de CI do meu portfólio](https://carloscharlesdev.cloud/notas/pipeline-ci-portfolio.html).

## Segurança

- Content-Security-Policy sem `unsafe-inline`
- Dependabot verificando toda semana as ações usadas no pipeline
- [`security.txt`](https://carloscharlesdev.cloud/.well-known/security.txt) com o contato para reportar falhas

## Contato

- Site: [carloscharlesdev.cloud](https://carloscharlesdev.cloud)
- LinkedIn: [carlos-charles-810426302](https://www.linkedin.com/in/carlos-charles-810426302)

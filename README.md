Website created with [Hugo](https://gohugo.io)  
Theme used [coder](https://github.com/luizdepra/hugo-coder)  
Managed with [Github Actions](https://github.com/features/actions)  

Site available here: [fabrizioregal.li](https://fabrizioregal.li)  

## Development and updates

Hugo 0.172.0 (standard edition) and Dart Sass 1.98.0 are pinned in the Pages workflow.
Install Hugo and native Dart Sass (with embedded protocol support) locally, then:

```bash
git clone --recurse-submodules https://github.com/fabreg/fabreg.github.io.git
cd fabreg.github.io
hugo server
```

The Coder theme is a Git submodule pinned to a specific upstream commit. To update it on a separate branch:

```bash
git submodule update --init --recursive
git submodule update --remote themes/hugo-coder
git add themes/hugo-coder
hugo --gc --minify
```

Review the upstream changes and the local overrides in `layouts/` (footer, sharing buttons and post layout). Open a pull request and check the build before merging. Only main deploys to GitHub Pages. Keep Hugo and Dart Sass versions and the Sass archive checksum in sync with the workflow.

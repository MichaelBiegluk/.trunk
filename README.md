# What is `.trunk`?

Trunk Check uses `.trunk` to find issues in your repositories and pull requests. Learn more
[here][check-github-integration].

Your `.trunk` repository should always be created by generating it from the
[`trunk-io/.trunk-template`](https://github.com/trunk-io/.trunk-template) repository.

[check-github-integration]: https://docs.trunk.io/docs/check-github-integration


## Mintlify docs proxy

This repository includes a Cloudflare Worker script at `src/mintlify-docs-proxy.js`
that proxies `/docs` requests to the Mintlify docs host while preserving regular
origin handling for all other requests.

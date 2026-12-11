# Security

- No credentials or administrator passwords are stored in source.
- `/admin` is a CMS shell only and is not connected to authentication. It must not be treated as secure or operational until a GitHub OAuth backend is configured and tested.
- Contact submissions are not accepted or stored; the form is disabled pending a secure delivery implementation.
- Do not insert untrusted HTML in authored content. Keep public content in reviewed source files.
- Static production content contains no private records.
- `public/_headers` supplies basic browser security headers on compatible static hosts. Configure HTTPS at the host and validate deployed headers.
- Review dependencies with `npm audit` and apply maintained patches before production releases.

{
  description = "Zeabur OSS website development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
  };

  outputs =
    { self, ... }@inputs:

    let
      supportedSystems = [
        "x86_64-linux"
        "aarch64-linux"
        "aarch64-darwin"
      ];
      forEachSupportedSystem =
        f:
        inputs.nixpkgs.lib.genAttrs supportedSystems (
          system:
          f {
            inherit system;
            pkgs = import inputs.nixpkgs { inherit system; };
          }
        );
    in
    {
      devShells = forEachSupportedSystem (
        { pkgs, system }:
        {
          default = pkgs.mkShell {
            packages = with pkgs; [
              bun
              nodejs
              git
              jq

              shellcheck

              # pyftsubset, for scripts/heading-font.ts.
              (python3.withPackages (p: [
                p.fonttools
                p.brotli
              ]))

              self.formatter.${system}
            ];

            env = {
              # The prebuilt native modules (sharp, @resvg/resvg-js) link libstdc++, which Nix's
              # bun does not find on a non-NixOS host such as the GitHub runner.
              LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [ pkgs.stdenv.cc.cc.lib ];
              # Chromium for the page review (scripts/review.ts). playwright-core in package.json
              # must match playwright-driver.version.
              PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers-chromium}";
              PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
            };
          };

          # .github/actions/docs-check, in the CI of the repositories whose docs the site publishes.
          docs-check = pkgs.mkShellNoCC {
            packages = with pkgs; [
              bun
              git
            ];
          };
        }
      );

      formatter = forEachSupportedSystem ({ pkgs, ... }: pkgs.nixfmt);
    };
}

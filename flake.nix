{
  description = "Zeabur OSS website development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    # The base shell of every zeabur-oss repository: Bun, the release tools and the shared linters.
    oss = {
      url = "github:zeabur-oss/.github/04f6352ae505034516bbe14e08f1727367a897ec";
      inputs.nixpkgs.follows = "nixpkgs";
    };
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
            inputsFrom = [ inputs.oss.devShells.${system}.base ];
            packages = with pkgs; [
              nodejs
              git

              # fontTools, for scripts/line_seed.py.
              (python3.withPackages (p: [
                p.fonttools
                p.brotli
              ]))

              self.formatter.${system}
            ];

            # The pre-commit hook checks formatting (scripts/hooks/pre-commit).
            shellHook = ''
              git rev-parse --git-dir >/dev/null 2>&1 && git config core.hooksPath scripts/hooks
            '';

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

          # The build job of .github/workflows/pages.yml: only what its steps run, because every run
          # downloads it. Git comes from the runner.
          ci = pkgs.mkShellNoCC {
            packages = [
              inputs.oss.inputs.nix-bun.packages.${system}.default
              pkgs.nodejs
              pkgs.shellcheck
              pkgs.nixfmt
            ];
            # For sharp and @resvg/resvg-js, as in the default shell.
            env.LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [ pkgs.stdenv.cc.cc.lib ];
          };

          # The deploy job of .github/workflows/pages.yml: cf (package.json) runs on Node, not Bun.
          deploy = pkgs.mkShellNoCC {
            packages = [
              inputs.oss.inputs.nix-bun.packages.${system}.default
              pkgs.nodejs_26
            ];
          };

          # .github/actions/docs-check, in the CI of the repositories whose docs the site publishes.
          docs-check = pkgs.mkShellNoCC {
            packages = [
              inputs.oss.inputs.nix-bun.packages.${system}.default
              pkgs.git
            ];
          };
        }
      );

      formatter = forEachSupportedSystem ({ pkgs, ... }: pkgs.nixfmt);
    };
}

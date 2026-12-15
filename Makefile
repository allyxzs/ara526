.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara526 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara526 demo

grafico:
	./bin/ara526 grafico assets/grafico.svg

serve:
	./bin/ara526 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara526 grafico /tmp/ara526-grafico-check.svg
	diff assets/grafico.svg /tmp/ara526-grafico-check.svg
	./bin/ara526 demo > /dev/null

clean:
	rm -rf node_modules dist

"""Public GitHub REST reads only, no token. No comment bodies or usernames exported."""
import datetime, json, re, subprocess, sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

repo = 'romuvdc-prog/mtb-setup-lab'
web = 'https://github.com/'+repo
api = 'https://api.github.com/repos/'+repo+'/'
def read(endpoint):
    return json.loads(subprocess.check_output(['curl','-q','-fsS','--max-time','30',api+endpoint]))

def collect(endpoint):
    pages = []
    for page in range(1,11):
        batch = read(endpoint+('&' if '?' in endpoint else '?')+f'per_page=100&page={page}')
        if not isinstance(batch,list):
            raise ValueError('unexpected GitHub response')
        pages.extend(batch)
        if len(batch)<100:
            return pages
    raise RuntimeError('incomplete pagination')

def main():
    qa = json.loads(Path(sys.argv[1]).read_text())
    with ThreadPoolExecutor(4) as pool:
        items = pool.submit(collect,'issues?state=open')
        commits = pool.submit(read,'commits?sha=main&per_page=3')
        workflows = pool.submit(read,'actions/workflows?per_page=100')
        threads = {n:pool.submit(collect,f'issues/{n}/comments') for n in (23,21,22,24,34)}
        heads = {n:pool.submit(read,f'pulls/{n}') for n in (21,22,24,34)}
    pins = dict(re.findall(r"^(main|21|22|24) ([0-9a-f]{40})$", Path(__file__).with_name('inputs.sh').read_text(), re.M))
    drift = [k for k, sha in pins.items() if sha != (commits.result()[0]['sha'] if k=='main' else heads[int(k)].result()['head']['sha'])]
    lines=['# COPIL • Gravity • '+str(datetime.datetime.now(datetime.timezone.utc).date()),
           '', 'Instantané public. Les tests locaux concernent les révisions de inputs.sh.']
    lines += ['','Révisions différentes de la campagne locale — '+(', '.join(drift) or 'aucune'), '']
    for kind,label in [(False,'Issues ouvertes'),(True,'PR ouvertes')]:
        ids=sorted(x['number'] for x in items.result() if ('pull_request' in x)==kind)
        lines.append('- '+label+' — '+', '.join(f'[#{n}]({web}/issues/{n})' for n in ids))
    lines += ['','## Main et automatisation','']
    for c in commits.result():
        sha=c['sha']
        lines.append(f"- [{sha[:10]}]({web}/commit/{sha}) — "+c['commit']['committer']['date'])
    lines.append('- Workflows déclarés dans Actions au relevé — '+str(workflows.result()['total_count']))
    lines += ['','## Dernières transmissions','','| Fil | État | Dernière preuve |','|---|---|---|']
    for n,thread in threads.items():
        state='COPIL'
        if n in heads:
            p=heads[n].result()
            state=('fusionnée' if p['merged'] else p['state'])+' '+p['head']['sha'][:10]
        latest=max(thread.result(),key=lambda x:x['id'])
        lines.append(f"| #{n} | {state} | [{latest['created_at']}]({web}/issues/{n}#issuecomment-{latest['id']}) |")
    lines += ['','## Contrôles locaux','']
    for key,r in qa.items():
        lines.append('- '+key+' — '+('OK' if r['ok'] else 'ÉCHEC')+' '+str(r.get('detail') or r.get('files') or ''))
    lines += ['','## Réserves du mandat à requalifier manuellement','',
              '- A2/A3 → A4 · M0 suspendu au bootstrap, aux archives privées et à la comparaison des clones. M1 et M2 non autorisés.',
              '- A2/A5 · compléter les routes et sources de LIV-A5-004 avant visa indépendant.',
              '- A3/A4 · BUG-AUTH-003 et TEST-MULTI-01 à 07 à confirmer sur deux sessions. BUG-QA-SUSP-010 en attente du contrôle runtime.',
              '- PO · aucun arbitrage budgétaire identifié. Validation finale avant production.']
    if drift:
        lines.append('Ne pas transférer ces résultats aux nouvelles révisions sans réexécution.')
    print('\n'.join(lines))

if __name__=='__main__':
    main()

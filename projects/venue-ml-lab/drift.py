"""Monitor score distributions using fixed bins and population stability index."""
import argparse, json, math, random
from pathlib import Path

def histogram(values, bins=10):
    if len(values) < 50:
        raise ValueError('Need at least 50 scores per window')
    counts = [0.5]*bins
    for value in values:
        if type(value) not in (float,int) or not 0 <= value <= 1:
            raise ValueError('Expected finite scores in [0,1]')
        counts[min(int(value*bins),bins-1)] += 1
    return [n/sum(counts) for n in counts]

def compare(reference, current, limit=.2):
    base, now = map(histogram, (reference,current))
    contributions = [(b-a)*math.log(b/a) for a,b in zip(base,now)]
    psi = sum(contributions)
    return dict(psi=round(psi,6), alert=psi>=limit, limit=limit,
                reference_size=len(reference), current_size=len(current),
                by_bin=[round(x,6) for x in contributions])

def sample(seed, shifted=False):
    rng = random.Random(seed)
    return [rng.betavariate(5 if shifted else 2,5) for _ in range(2000)]

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--windows',nargs=2,type=Path,metavar=('BASE','NEW'))
    args = parser.parse_args()
    if args.windows:
        result = compare(*(json.loads(p.read_text()) for p in args.windows))
    else:
        result = {k:compare(sample(1),sample(2,v)) for k,v in [('stable',False),('shift',True)]}
    print(json.dumps(result,indent=2))
    if result.get('alert'):
        raise SystemExit(2)

"""Generate independent event days; only the browser coefficients are exported."""
import json, math, random
from sklearn.linear_model import Ridge

def day(seed):
    r = random.Random(seed + 43831)
    peak = r.uniform(29, 52)
    height = r.uniform(17, 36)
    spread = r.uniform(10, 22)
    return [max(0, round(4+height*math.exp(-.5*((t-peak)/spread)**2)+r.gauss(0,2))) for t in range(90)]

def samples(seeds):
    for seed in seeds:
        a = day(seed)
        for t in range(5,86):
            yield a[t-5:t],sum(a[t:t+5])/5

def fit():
    x,y = zip(*samples(range(400)))
    model = Ridge(alpha=5).fit(x,y)
    result = dict(weights=model.coef_.tolist(), intercept=float(model.intercept_))
    test = list(samples(range(400,500)))
    err = lambda fn: round(sum(abs(fn(row)-target) for row,target in test)/len(test),4)
    result.update(test_windows=len(test), model_mae=err(lambda row:sum(w*v for w,v in zip(result['weights'],row))+result['intercept']),
                  persistence_mae=err(lambda row:row[-1]),mean_mae=err(lambda row:sum(row)/5))
    return result

if __name__ == '__main__':
    data=fit()
    print(data)
    with open('model.mjs','w') as f:
        f.write('export default '+json.dumps(data,indent=2)+';\n')

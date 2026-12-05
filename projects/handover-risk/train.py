"""Deterministic synthetic operations simulation; temporal validation, model export."""
import json
from pathlib import Path
import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, average_precision_score, brier_score_loss, precision_score, recall_score
from sklearn.preprocessing import StandardScaler
ROOT = Path(__file__).parent
FEATURES = ['shortage_pct','criticality','hours_left','supplier_delay','change_count','inspection_age']

def simulate(seed=42, n=24000):
    rng = np.random.default_rng(seed)
    day = np.arange(n)//200
    x = np.column_stack([rng.beta(2,8,n)*100,rng.integers(1,4,n),rng.uniform(2,72,n),rng.binomial(1,.24,n),rng.poisson(1.5,n),rng.uniform(0,48,n)])
    z = -3.5 + .065*x[:,0]+.53*x[:,1]-.045*x[:,2]+1.15*x[:,3]+.25*x[:,4]+.023*x[:,5]+.45*(day>=100)+.45*(x[:,0]>35)*(x[:,3]==1)
    y = rng.binomial(1,1/(1+np.exp(-z)))
    return x,y,day

def scores(y,p):
    return {k:round(float(v),4) for k,v in {'roc_auc':roc_auc_score(y,p),'average_precision':average_precision_score(y,p),'brier':brier_score_loss(y,p)}.items()}

def train():
    x,y,day=simulate(); tr=day<80; va=(day>=80)&(day<100); te=day>=100
    scaler=StandardScaler().fit(x[tr]); a=scaler.transform(x)
    lr=LogisticRegression(max_iter=1000).fit(a[tr],y[tr]); gb=HistGradientBoostingClassifier(max_iter=100,max_leaf_nodes=15,random_state=42).fit(x[tr],y[tr])
    pv=lr.predict_proba(a[va])[:,1]; pt=lr.predict_proba(a[te])[:,1]
    thresholds=np.linspace(.05,.85,81)
    costs=[5*np.sum((pv<t)&(y[va]==1))+np.sum((pv>=t)&(y[va]==0)) for t in thresholds]
    t=float(thresholds[np.argmin(costs)]); pred=pt>=t
    top=np.argsort(-pt,kind='stable')[:int(.2*len(pt))]; base=np.argsort(-x[te,0],kind='stable')[:len(top)]
    calibration=[]
    for lo in np.arange(0,1,.1):
        mask=(pt>=lo)&(pt<lo+.1)
        if mask.any(): calibration.append({'predicted':round(float(pt[mask].mean()),4),'observed':round(float(y[te][mask].mean()),4),'n':int(mask.sum())})
    model={'features':FEATURES,'mean':scaler.mean_.tolist(),'scale':scaler.scale_.tolist(),'weights':lr.coef_[0].tolist(),'intercept':float(lr.intercept_[0]),'threshold':round(t,4),'metrics':{'train_n':int(tr.sum()),'validation_n':int(va.sum()),'test_n':int(te.sum()),'prevalence':round(float(y[te].mean()),4),'logistic':scores(y[te],pt),'boosting':scores(y[te],gb.predict_proba(x[te])[:,1]),'shortage_only':{'roc_auc':round(float(roc_auc_score(y[te],x[te,0])),4),'average_precision':round(float(average_precision_score(y[te],x[te,0])),4)},'alert_precision':round(float(precision_score(y[te],pred)),4),'alert_recall':round(float(recall_score(y[te],pred)),4),'alert_rate':round(float(pred.mean()),4),'top20_capture':round(float(y[te][top].sum()/y[te].sum()),4),'baseline_top20_capture':round(float(y[te][base].sum()/y[te].sum()),4),'calibration':calibration},'examples':[{'id':f'JOB-{i+1:03d}','features':[round(float(v),2) for v in row]} for i,row in enumerate(x[te][:24])]}
    (ROOT/'model.json').write_text(json.dumps(model,indent=2)+'\n'); return model

def predict(model, values):
    x=np.asarray(values,dtype=float)
    if x.shape!=(6,) or not np.isfinite(x).all(): raise ValueError('Expected six finite features')
    bounds=[(0,100),(1,3),(0,168),(0,1),(0,30),(0,168)]
    if any(not lo<=v<=hi for v,(lo,hi) in zip(x,bounds)) or any(x[i]!=int(x[i]) for i in (1,3,4)): raise ValueError('Input outside supported range')
    parts=(x-model['mean'])/model['scale']*model['weights']; p=float(1/(1+np.exp(-(model['intercept']+parts.sum()))))
    return {'risk':p,'alert':p>=model['threshold'],'contributions':dict(zip(FEATURES,parts.tolist()))}

if __name__=='__main__': print(json.dumps(train()['metrics'],indent=2))

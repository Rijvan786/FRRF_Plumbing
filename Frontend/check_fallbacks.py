
import os

files = [
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\socketio\pages\customer_tracking.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\order\components\Payment.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\order\components\Payment-success.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\order\components\CustomerProfile.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\technician\pages\TechnicianDashboard.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\technician\component\TechnicianNotification.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\technician\pages\TechnicianTracking.jsx',
  r'c:\Users\Rijva\Desktop\MeasureP\FRRF_Plumbing\Frontend\src\features\technician\component\Verify_Plumber_work.jsx'
]

targets = ['LIVE_DEMO', "|| '", '|| "', '|| 500', '|| 3250', '|| 250', 'ORDER_EMERGENCY']
for fpath in files:
    fname = os.path.basename(fpath)
    print(f'=== {fname} ===')
    with open(fpath, 'r', encoding='utf-8') as f:
        for idx, line in enumerate(f, 1):
            if any(t in line for t in targets):
                print(f'  L{idx}: {line.strip()[:110]}')

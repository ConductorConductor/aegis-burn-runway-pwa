# Verification Notes

Interactive browser verification used a representative profile of **$50,000** liquid cash, **$4,200** fixed monthly expenses, **$1,800** variable monthly expenses, and **$7,500** monthly income.

| Check | Observed result |
| --- | --- |
| Onboarding progression | The three-step setup validated cash and expense inputs, moved through each screen, and opened the command center. |
| Monthly burn | The dashboard showed **$6,000**, which equals $4,200 + $1,800. |
| Absolute runway | The dashboard showed **253 days**, matching `(50,000 / 6,000) × 30.4 = 253.33…`. |
| Six-month reserve | The dashboard correctly marked the $36,000 6-month reserve as covered. |
| What-if scenario | At a 10% expense cut, it showed a $5,400 monthly burn and approximately **+28 days**, consistent with the underlying calculation. |
| Savings target | A $2,000 target over 6 months displayed approximately $333/month and $77/week, within the available monthly margin. |
| Privacy state | The browser reported a local-save confirmation after onboarding; no personal data path is sent to an application backend. |

The settings view was also opened successfully. Switching the display from dollars to euros immediately showed a local-save confirmation, and the page exposes the expected currency options, privacy disclosure, and a guarded destructive wipe control.

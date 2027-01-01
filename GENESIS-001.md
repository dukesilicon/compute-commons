# GENESIS-001 — Ten Machines, One Inquiry

**Public experimental proposal · The Compute Commons · Working preview · 1 January 2027**

## The institutional question

Can ten independently controlled personal computers voluntarily contribute computation to a scientific inquiry chosen together, and produce a verified research asset that another investigator can use?

GENESIS-001 is an experiment in coordination and collective patronage. It does not presume that distributed computation is faster, cheaper or scientifically necessary for every workload. Its purpose is to establish the conditions under which it might become useful.

## Proposed scope

| Parameter | Proposed pilot |
|---|---|
| Participants | Ten consenting people, each controlling a distinct authorised personal computer |
| Duration | Seven days |
| Resource class | CPU only; one browser worker per device |
| Daily offer | Up to two hours per participant |
| Nominal ceiling | 140 worker-hours (10 × 2 × 7) |
| Scientific allocation | One collectively selected, reviewed investigation |
| Funding requirement | $750 |

An offer is permission subject to a limit, not consumed computation. A worker is not a guaranteed dedicated CPU core. We will distinguish actual useful work, elapsed time, verification and coordination overhead. The pilot may finish before its available budget is exhausted.

## The proposed architecture

```mermaid
flowchart TD
    Q[Reviewed scientific proposals] --> D[Collective decision]
    D --> A[Bounded allocation and job manifest]
    O[Ten independently controlled PCs] --> C[Voluntary capacity offers and consent]
    C --> S[Coordinator]
    A --> S
    S --> W[Independent work units]
    W --> R[Returned results]
    R --> V[Verification and reconciliation]
    V --> X[Accepted dataset and contribution records]
    X --> Y[Reusable scientific asset]
    Y --> I[Independent reuse]
```

The coordinator is proposed infrastructure, not yet a remote service demonstrated across ten PCs.

- **Governance and allocation.** Scientific proposals are reviewed for merit, computational necessity and suitability for distribution before the participants choose an investigation.
- **Contributor control.** An authorised owner offers bounded capacity and retains the ability to withdraw it. No unrestricted access to the computer is required.
- **Orchestration.** A coordinator assigns independent work units to available workers. Interrupted work can be reassigned; returned copies must not be counted twice.
- **Verification.** Returned and accepted results are distinct. The study will have an independent verification route; disputed outputs will not enter a scientific release.
- **Scientific custody.** Accepted observations, provenance, methodology, limitations and reuse terms form the research asset. Contribution records account for what each participant supplied. They confer no equity in the pilot.

## The scientific workload

Candidate investigations will be assessed before selection. Possible examples include finite synthetic road-network resilience and resource-allocation questions. The study must have a defensible scientific purpose, a tractable verification method and meaningful independently executable units. We will optimise the algorithm before deciding whether distribution is useful. If the task can be completed trivially by simpler means, we will not manufacture work; we will seek a better candidate or describe the exercise as a coordination rehearsal.

## What we will evaluate

| Dimension | Evidence sought |
|---|---|
| Participation and allocation | Ten distinct authorised computers, a recorded collective decision and actual accepted work from contributors |
| Reliability | Work can complete despite interruptions; results are reconciled without duplicate credit |
| Scientific validity | Complete verified coverage for the selected finite inquiry; unresolved discrepancies excluded |
| Contributor control | Owners can stop or withdraw their offers; no unauthorised work |
| Reuse | An independent reviewer can reproduce the reported summary and use the asset to answer a further question |
| Economics | Verified throughput and total costs compared with a single well-used machine and, where feasible, equivalent cloud computation |

Results for each dimension will be reported separately, including failures and partial achievements. A complete ten-machine claim requires all ten independently controlled machines to have contributed. Simultaneous concurrency will be distinguished from sequential participation. This pilot cannot establish representative governance, commercial viability, general demand or GPU scalability.

## Demonstrated, proposed, future

**Demonstrated locally:** the existing prototype has divided work across browser sessions on one physical machine, verified returned batches, excluded duplicate and corrupt returns, credited accepted work and produced reusable research records.

**Proposed by GENESIS-001:** extend the coordination experiment to ten separately controlled PCs with one CPU worker each. This has not yet been undertaken.

**Longer-term ambition:** investigate suitable independent GPU workloads across personal workstations, privately owned accelerator racks, institutional facilities and authorised cloud capacity. GPU orchestration, pooled memory and geographically distributed training require separate engineering and experimental evidence. They are outside GENESIS-001.

## Funding

| Item | USD |
|---|---:|
| Engineering and research | 460 |
| Independent review | 120 |
| Participant honoraria | 100 |
| Hosting and communication | 30 |
| Reference computation | 20 |
| Contingency | 20 |
| Total | **750** |

A nominal 140 vCPU-hours at the founding deck's reference cloud rate of $0.04937 per hour would cost about $6.91, excluding extras and assuming the specified reference instance. This is not a measured equivalent workload or a current price quote. The $750 funds the institutional experiment, including coordination, participant involvement, review and reproducible evidence, rather than purchasing 140 hours of computation.

## Intended public outputs

A versioned account of the scientific selection and methods, software needed for reproducibility, an anonymised contribution summary, checked research assets and an independent reuse assessment, with limitations and failures reported. The detailed implementation protocol, participant safeguards, risk register and approval decisions remain internal pending founder approval.

Recruitment has not opened. The pilot has not been funded or run. The Commons is an independent institutional proposal.


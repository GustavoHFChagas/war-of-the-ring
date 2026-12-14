import { describe, expect, it } from 'vitest';
import { calculateArmyValue, evaluateQuellerMatchup } from '../engine/armyValue';

describe('Queller Bot v3.2 Army Value Engine', () => {
  it('matches official Queller v3.2 Cheat Sheet starting Mobile Army values', () => {
    // Dol Guldur starting army: 5 Regulars + 1 Elite + 1 Nazgûl -> HP 7 + Dice 5 + Lead 1 = 13
    const dolGuldur = calculateArmyValue({
      regulars: 5,
      elites: 1,
      leaders: 1,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
    });
    expect(dolGuldur.finalValue).toBe(13);

    // Orthanc starting army: 4 Regulars + 1 Elite + 0 Leaders -> HP 6 + Dice 5 + Lead 0 = 11
    const orthanc = calculateArmyValue({
      regulars: 4,
      elites: 1,
      leaders: 0,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
    });
    expect(orthanc.finalValue).toBe(11);
  });

  it('matches official Queller v3.2 Cheat Sheet Stronghold target values (x1.5 rounded down)', () => {
    // Helm's Deep: 1 Regular in Stronghold -> (1 HP + 1 Die + 0 Lead) * 1.5 = floor(3) = 3
    const helmsDeep = calculateArmyValue({
      regulars: 1,
      elites: 0,
      leaders: 0,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      terrain: 'stronghold',
    });
    expect(helmsDeep.finalValue).toBe(3);

    // Rivendell: 2 Elites + 1 Leader in Stronghold -> (4 HP + 2 Dice + 1 Lead) = 7 -> floor(7 * 1.5) = 10
    const rivendell = calculateArmyValue({
      regulars: 0,
      elites: 2,
      leaders: 1,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      terrain: 'stronghold',
    });
    expect(rivendell.finalValue).toBe(10);

    // Lorien: 1 Regular + 2 Elites + 1 Leader in Stronghold -> (5 HP + 3 Dice + 1 Lead) = 9 -> floor(9 * 1.5) = 13
    const lorien = calculateArmyValue({
      regulars: 1,
      elites: 2,
      leaders: 1,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      terrain: 'stronghold',
    });
    expect(lorien.finalValue).toBe(13);

    // Minas Tirith: 3 Regulars + 1 Elite + 1 Leader in Stronghold -> (5 HP + 4 Dice + 1 Lead) = 10 -> floor(10 * 1.5) = 15
    const minasTirith = calculateArmyValue({
      regulars: 3,
      elites: 1,
      leaders: 1,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      terrain: 'stronghold',
    });
    expect(minasTirith.finalValue).toBe(15);
  });

  it('multiplies HP for ONLY the 5 strongest units in a Stronghold', () => {
    // 6 Regulars in Stronghold: top 5 HP = 5, overflow HP = 1; Dice = 5, Lead = 0
    // floor((5 + 5 + 0) * 1.5) + 1 = 15 + 1 = 16
    const garrison = calculateArmyValue({
      regulars: 6,
      elites: 0,
      leaders: 0,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      terrain: 'stronghold',
    });
    expect(garrison.finalValue).toBe(16);
  });

  it('excludes Saruman leadership when evaluating Mobile and halves value on Sortie', () => {
    const withSarumanMobile = calculateArmyValue({
      regulars: 3,
      elites: 0,
      leaders: 0,
      captainsOrMinionsLeadership: 1,
      captainsOfTheWest: 0,
      includesSaruman: true,
      evaluatingMobility: true,
    });
    expect(withSarumanMobile.effectiveLeadership).toBe(0);
    expect(withSarumanMobile.finalValue).toBe(6);

    const sortie = calculateArmyValue({
      regulars: 3,
      elites: 1,
      leaders: 1,
      captainsOrMinionsLeadership: 0,
      captainsOfTheWest: 0,
      isSortie: true,
    });
    // Raw = 5 HP + 4 Dice + 1 Lead = 10 -> Sortie x0.5 = 5
    expect(sortie.finalValue).toBe(5);
  });

  it('marks stacking-limit army with Witch-king as Aggressive even against higher value', () => {
    const res = evaluateQuellerMatchup(
      {
        regulars: 10,
        elites: 0,
        leaders: 0,
        captainsOrMinionsLeadership: 2,
        captainsOfTheWest: 0,
        hasWitchKing: true,
        isActiveNation: true,
      },
      {
        regulars: 0,
        elites: 5,
        leaders: 2,
        captainsOrMinionsLeadership: 2,
        captainsOfTheWest: 1,
        terrain: 'stronghold',
        isActiveNation: true,
      }
    );
    expect(res.shadow.atStackingLimit).toBe(true);
    expect(res.isAggressive).toBe(true);
  });
});

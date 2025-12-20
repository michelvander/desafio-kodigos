
type ChecklistProps = {
  equipmentOk: boolean;
  areaClean: boolean;
  testPerformed: boolean;
  onChange: (data: {
    equipmentOk: boolean;
    areaClean: boolean;
    testPerformed: boolean;
  }) => void;
};

export default function Checklist({
  equipmentOk,
  areaClean,
  testPerformed,
  onChange
}: ChecklistProps) {
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={equipmentOk}
          onChange={e =>
            onChange({
              equipmentOk: e.target.checked,
              areaClean,
              testPerformed
            })
          }
        />
        Equipment OK
      </label>

      <br />

      <label>
        <input
          type="checkbox"
          checked={areaClean}
          onChange={e =>
            onChange({
              equipmentOk,
              areaClean: e.target.checked,
              testPerformed
            })
          }
        />
        Clean place
      </label>

      <br />

      <label>
        <input
          type="checkbox"
          checked={testPerformed}
          onChange={e =>
            onChange({
              equipmentOk,
              areaClean,
              testPerformed: e.target.checked
            })
          }
        />
        Test finished
      </label>
    </div>
  );
}

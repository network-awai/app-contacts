import { useEffect, useState } from "react";
import type { ObjectSet, Osdk } from "@osdk/client";
import { useObjectSet, useOsdkFunction, useOsdkObjects } from "@osdk/react";
import { Person, possibleDuplicates } from "@renrakusaki/osdk";
import { href } from "../app/services.tsx";
import { MergeDialog } from "./PersonDetail.tsx";

type PersonObj = Osdk.Instance<Person>;

/** Every active person checked with the possibleDuplicates Function; each pair is shown once. */
export function DuplicatesView() {
  const { data: people } = useOsdkObjects(Person, { where: { state: "active" }, orderBy: { displayName: "asc" } });
  const [merging, setMerging] = useState<[PersonObj, PersonObj] | null>(null);
  const [found, setFound] = useState<Record<string, number>>({});
  const report = (id: string, n: number) => setFound((f) => (f[id] === n ? f : { ...f, [id]: n }));
  if (!people) return <p className="awai-muted">読み込み中…</p>;
  return (
    <div className="awai-stack">
      <p className="awai-muted awai-caption">名前・メールアドレス・電話番号が同じ連絡先を探します。</p>
      <ul className="o-list" aria-label="重複の候補">
        {people.map((p) => <DuplicateRow key={p.personId} person={p} onReport={report} onMerge={(other) => setMerging([p, other])} />)}
      </ul>
      {people.every((p) => found[p.personId] === 0) && <p className="o-empty awai-muted">重複している連絡先はありません。</p>}
      {merging && <MergeDialog a={merging[0]} b={merging[1]} onClose={() => setMerging(null)} />}
    </div>
  );
}

function useDuplicates(personId: string) {
  const fn = useOsdkFunction(possibleDuplicates, { params: { personId }, dependsOn: ["Person", "EmailAddress", "PhoneNumber"] });
  return useObjectSet(fn.data as ObjectSet<Person> | undefined, {}).data as PersonObj[] | undefined;
}

function DuplicateRow({ person, onMerge, onReport }: { person: PersonObj; onMerge: (other: PersonObj) => void; onReport: (id: string, n: number) => void }) {
  const all = useDuplicates(person.personId);
  // Only pairs where this person sorts first, so A↔B shows once.
  const dups = (all ?? []).filter((d) => d.personId > person.personId);
  useEffect(() => {
    if (all) onReport(person.personId, dups.length);
  }, [all, dups.length, person.personId, onReport]);
  if (dups.length === 0) return null;
  return (
    <>
      {dups.map((d) => (
        <li key={d.personId} className="o-row-item o-pad">
          <span>
            <a href={href("person", person.personId)}>{person.displayName}</a>
            <span aria-hidden="true"> ⇔ </span>
            <a href={href("person", d.personId)}>{d.displayName}</a>
          </span>
          <button type="button" className="awai-button awai-button--tonal" aria-label={`${person.displayName} と ${d.displayName} を統合`} onClick={() => onMerge(d)}>統合する</button>
        </li>
      ))}
    </>
  );
}

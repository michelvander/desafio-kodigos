
export default function PhotoUpload({ onFile }: any) {
  return <input type="file" onChange={e => onFile(e.target.files[0])} />;
}

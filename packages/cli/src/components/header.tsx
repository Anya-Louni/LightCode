export function Header() {
    return (
        <box justifyContent="center" alignItems="center">
            <box flexDirection="row" justifyContent="center" alignItems="center" gap={0.5}>
                <ascii-font font="pallet" text="Light"  />
                <ascii-font font="pallet" text="Code" color="#ee6fb9" />
            </box>
        </box>
    );
}
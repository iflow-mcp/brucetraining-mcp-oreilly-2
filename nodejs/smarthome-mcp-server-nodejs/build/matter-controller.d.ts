#!/usr/bin/env node
/**
 * Matter Controller Module
 *
 * This module provides TypeScript functions to control Matter-compatible smart home devices.
 * It wraps the Matter Shell CLI tool, providing a clean async/await interface for:
 * - Turning lights on/off
 * - Toggling light state
 * - Reading current light state
 * - Listing commissioned devices
 *
 * The module communicates with Matter devices through the Matter Shell, which handles
 * the low-level Matter protocol communication.
 *
 * @module matter-controller
 */
/**
 * Default Node ID for the Matter light device.
 * This is the unique identifier assigned to your light during the Matter commissioning process.
 *
 * HOW TO FIND YOUR NODE ID:
 * 1. Run: npx matter-shell
 * 2. In the shell, type: nodes list
 * 3. Copy the Node ID of your device
 *
 * IMPORTANT: Replace this with your actual device's Node ID
 */
export declare const DEFAULT_LIGHT_NODE_ID: string;
/**
 * Default Endpoint ID for the light device.
 *
 * WHAT IS AN ENDPOINT?
 * In Matter protocol, a single physical device can have multiple "endpoints".
 * Each endpoint represents a distinct functional unit within the device.
 *
 * Examples:
 * - A smart light bulb typically has endpoint 1 for the light function
 * - A smart power strip might have endpoints 1, 2, 3, 4 for each outlet
 * - A combination device (e.g., light + fan) might have endpoint 1 for light, endpoint 2 for fan
 *
 * For most single-function lights, endpoint 1 is correct.
 * If your device has multiple controllable parts, you may need to specify different endpoints.
 */
export declare const DEFAULT_ENDPOINT_ID: string;
/**
 * Result object returned by all Matter control operations.
 * Provides structured information about the operation outcome.
 */
export interface MatterCommandResult {
    /** Whether the command executed successfully */
    success: boolean;
    /** Human-readable message describing the result */
    message: string;
    /** Raw output from the Matter Shell (useful for debugging) */
    rawOutput: string;
    /** Error message if the command failed */
    error?: string;
}
/**
 * Result object specifically for light state queries.
 * Extends MatterCommandResult with state information.
 */
export interface LightStateResult extends MatterCommandResult {
    /** Current state of the light: true = ON, false = OFF, undefined = unknown */
    isOn?: boolean;
}
/**
 * Turns the light ON.
 *
 * Sends the 'on' command to the OnOff cluster of the specified Matter device.
 *
 * @param nodeId - The Matter Node ID of the device (defaults to DEFAULT_LIGHT_NODE_ID)
 * @param endpointId - The endpoint ID on the device (defaults to DEFAULT_ENDPOINT_ID)
 * @returns Promise resolving to the operation result
 *
 * @example
 * // Turn on the default light
 * const result = await turnOnLight();
 * if (result.success) {
 *   console.log('Light is now ON');
 * }
 *
 * @example
 * // Turn on a specific light
 * const result = await turnOnLight('1234567890', '2');
 */
export declare function turnOnLight(nodeId?: string, endpointId?: string): Promise<MatterCommandResult>;
/**
 * Turns the light OFF.
 *
 * Sends the 'off' command to the OnOff cluster of the specified Matter device.
 *
 * @param nodeId - The Matter Node ID of the device (defaults to DEFAULT_LIGHT_NODE_ID)
 * @param endpointId - The endpoint ID on the device (defaults to DEFAULT_ENDPOINT_ID)
 * @returns Promise resolving to the operation result
 *
 * @example
 * // Turn off the default light
 * const result = await turnOffLight();
 * if (result.success) {
 *   console.log('Light is now OFF');
 * }
 */
export declare function turnOffLight(nodeId?: string, endpointId?: string): Promise<MatterCommandResult>;
/**
 * Toggles the light state.
 *
 * If the light is ON, it will be turned OFF.
 * If the light is OFF, it will be turned ON.
 *
 * This is useful when you don't know or care about the current state
 * and just want to switch it.
 *
 * @param nodeId - The Matter Node ID of the device (defaults to DEFAULT_LIGHT_NODE_ID)
 * @param endpointId - The endpoint ID on the device (defaults to DEFAULT_ENDPOINT_ID)
 * @returns Promise resolving to the operation result
 *
 * @example
 * // Toggle the default light
 * const result = await toggleLight();
 * console.log(result.message); // "Successfully toggled light..."
 */
export declare function toggleLight(nodeId?: string, endpointId?: string): Promise<MatterCommandResult>;
/**
 * Gets the current state of the light.
 *
 * Reads the 'onOff' attribute from the OnOff cluster to determine
 * whether the light is currently ON or OFF.
 *
 * @param nodeId - The Matter Node ID of the device (defaults to DEFAULT_LIGHT_NODE_ID)
 * @param endpointId - The endpoint ID on the device (defaults to DEFAULT_ENDPOINT_ID)
 * @returns Promise resolving to the state result, including isOn boolean
 *
 * @example
 * // Check if the light is on
 * const result = await getLightState();
 * if (result.success && result.isOn !== undefined) {
 *   console.log(`Light is ${result.isOn ? 'ON' : 'OFF'}`);
 * }
 */
export declare function getLightState(nodeId?: string, endpointId?: string): Promise<LightStateResult>;
/**
 * Lists all commissioned Matter devices.
 *
 * This is useful for discovering available devices and their Node IDs.
 * Note: Devices must be commissioned before they appear in this list.
 *
 * @returns Promise resolving to the list of devices
 *
 * @example
 * // List all devices
 * const result = await listDevices();
 * console.log(result.rawOutput); // Shows all commissioned devices
 */
export declare function listDevices(): Promise<MatterCommandResult>;
//# sourceMappingURL=matter-controller.d.ts.map